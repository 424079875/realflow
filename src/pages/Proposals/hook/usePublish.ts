import useEnvChain from "@/Hook/common/useEnvChain";
import {useAppSelector} from "@/store/hook";
import {uploadJSONToIPFS} from "@/utils/upload-ipfs";
import {useCallback, useMemo, useState} from "react";
import {formatEther, parseEther} from "viem";
import {erc20ABI, useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import methodToCallData from "@/web3/methods/methodToCallData";
import useEnvFactoryAddress from "@/Hook/common/useEnvFactoryAddress";
import {checkApprove} from "@/web3/methods/checkApprove";
import {fetchBalance} from "@wagmi/core";
import {GovernorAbi} from "@/utils/constants/assets";
import writeContractUtil from "@/web3/writeContract";
import errorMessage from "@/web3/methods/formateError";
import {Message} from "@/utils/toast";
import {IContractCall, ISendTokenStore, IValueInput} from "@/type/store/proposals/proposalsCreat";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import useEnvChainId from "@/Hook/common/useEnvChainId";
import useDaoBaseInfo from "@/pages/Dao/hook/useDaoBaseInfo";
import {useConnectModal} from "@rainbow-me/rainbowkit";
const usePublish = (govnenorAddress: string, vtokenAddress: string) => {
  const {overview} = useDaoBaseInfo();
  const navigate = useNavigate();
  const {t} = useTranslation();
  const {address, isConnected} = useAccount();
  const envChainId = useEnvChainId();
  const {chain} = useNetwork();
  const {openConnectModal} = useConnectModal();
  const {switchNetwork} = useSwitchNetwork();
  // const proposalsContractAddress = "0x07414b903200E69B746e67D5E7eAD59cE660Ae6e";
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const factoryAddress = useEnvFactoryAddress();
  const envChainInfo = useEnvChain();
  const content = useAppSelector((state) => state.proposals.content);
  const title = useAppSelector((state) => state.proposals.title);
  const discustion = useAppSelector((state) => state.proposals.discustion);
  const transtionList = useAppSelector((state) => state.proposals.transtionList);
  const uploadMatadata = useCallback(async () => {
    const url = await uploadJSONToIPFS({
      title,
      content,
      discustion,
    });
    return url;
  }, [title, discustion, content]);
  const contractData = useMemo(() => {
    const targets: string[] = [];
    const values: string[] = [];
    const calldatas: string[] = [];
    const signatures: string[] = [];
    transtionList.forEach((item) => {
      // send token
      if (item.type === "token") {
        const info = item.info as ISendTokenStore;
        // is send eth
        if (info.defaultToken === envChainInfo.weth) {
          //send eth
          targets.push(info.recipient);
          values.push(parseEther(info.amout).toString());
          calldatas.push("");
          signatures.push("");
        } else {
          //send other erc20
          targets.push(info.defaultToken);
          values.push("0");
          const call = methodToCallData(erc20ABI, "transfer", [
            info.recipient,
            parseEther(info.amout),
          ]);
          calldatas.push(call);
          signatures.push("");
        }
      }
      if (item.type === "contract") {
        const info = item.info as IContractCall;
        const inputValues = info.inputValues.map((item) => {
          if (item.type === "uint256") {
            return item.value as string;
          }
          if (item.type === "uint256[]") {
            const list = item.value as string[];
            return list.map((valueItem) => valueItem);
          }
          if (item.type === "tuple" && Array.isArray(item.value)) {
            const values = JSON.parse(JSON.stringify(item.value)) as IValueInput[];
            return values
              .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
              .map((valueItem) => (valueItem as IValueInput)?.value ?? valueItem);
          }
          return item.value;
        });
        targets.push(info.contractAddress);
        values.push("0");
        const call = methodToCallData(JSON.parse(info.originAbi), info.functionName, inputValues);
        //console.log("call", call);
        calldatas.push(call);
        signatures.push("");
      }
    });
    return {
      targets,
      values,
      calldatas,
      signatures,
    };
  }, [transtionList, envChainInfo.weth]);
  // const getProposeCost = async () => {
  //   //get proposeCost count
  //   const res = (await readContract({
  //     address: factoryAddress,
  //     abi: FactotyAbi,
  //     chainId: envChainId,
  //     functionName: "proposeCost",
  //   })) as bigint;
  //   const needCount = formatEther(res);
  //   return needCount;
  // };
  const getProposeCost2 = async () => {
    return overview.currentStrategy.proposalThreshold
      ? formatEther(BigInt(overview.currentStrategy.proposalThreshold))
      : "0";
  };
  const createProposals = useCallback(async () => {
    try {
      if (!isConnected) {
        openConnectModal && openConnectModal();
        return;
      }
      if (chain?.id !== envChainId) {
        return switchNetwork && switchNetwork(envChainId);
      }
      const isSomeDataError = contractData.calldatas.some(
        (item, i) =>
          item === "" && (contractData.values[i] === "0" || contractData.values[i] === ""),
      );
      if (isSomeDataError) {
        return Message.error(t("proposals.create.someCallDataFormatError"));
      }
      setIsLoading(true);
      //console.log("data", contractData);
      //check payToken balance
      const balance = await fetchBalance({
        address: address as unknown as `0x${string}`,
        token: vtokenAddress as `0x${string}`,
      });
      const balanceNumber = balance.formatted;
      // return;
      //step1 get need paytoken amout
      //console.log("start get proposals count ");
      // const approveCount = await getProposeCost();
      const approveCount = await getProposeCost2();
      //console.log("approveCount", approveCount);
      // check is have enough token
      if (parseFloat(balanceNumber) < parseFloat(approveCount)) {
        setIsLoading(false);
        return Message.error(t("proposals.create.vTokenNotEnough"));
      }
      //step2 check approve
      //console.log("start check approve ");
      if (vtokenAddress.toLowerCase() === "0x0000000000000000000000000000000000001000")
        console.log("Ignore checkApprove as VT is gov token")
      else
        await checkApprove(vtokenAddress, erc20ABI, approveCount, factoryAddress);
      //step3 upload to ipfs
      //console.log("start upload ipfs");
      const description = await uploadMatadata();
      //console.log("ipfs", description);
      //step4 start send transtion
      //console.log("start write contract ");
      const receipt = await writeContractUtil({
        contractAddress: govnenorAddress,
        abi: GovernorAbi,
        functionName: "propose",
        args: [
          contractData.targets,
          contractData.values,
          contractData.signatures,
          contractData.calldatas,
          description,
        ],
      });
      console.log("receipt", receipt);
      Message.success(t("proposals.create.createProposalsSuccess"));
      navigate(`/${govnenorAddress}/proposals`);
    } catch (err) {
      console.log("err", err);
      errorMessage(err);
    }
    setIsLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contractData, factoryAddress, vtokenAddress, address]);
  return {
    isLoading,
    createProposals,
  };
};

export default usePublish;
