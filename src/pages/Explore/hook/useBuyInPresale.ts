import useEnvFactoryAddress from "@/Hook/common/useEnvFactoryAddress";

import {FactotyAbi} from "@/utils/constants/assets";
import writeContractUtil from "@/web3/writeContract";
import {readContract} from "@wagmi/core";
import {erc20ABI} from "@wagmi/core";
import {useAccount} from "wagmi";
// import usePayTokenAddress from "@/Hook/common/usePayTokenAddress";
import {useNavigate} from "react-router-dom";
import errorMessage from "@/web3/methods/formateError";
import {Message} from "@/utils/toast";
import {chainInfo} from "@/utils/constants/global";

import {useTranslation} from "react-i18next";
import {useState} from "react";

const useBuyInPresale = () => {
  const navigate = useNavigate();
  const {address} = useAccount();
  const envChainId = chainInfo.chainId;
  const contractAddress = useEnvFactoryAddress();
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const {t} = useTranslation();

  let tokenAddress: string = "";
  let payAddress: string = "";
  let payAmount: string = "";
  const buyInPresale = async (detailToken: string, payToken: string, assetAmount: string) => {
    try {
      tokenAddress = detailToken;
      payAddress = payToken;
      payAmount = assetAmount;
      //console.log(createInfo);
      //step1 approve
      setIsPaying(true);
      await checkApprove();
      // step2
      await buyContract();
      setIsPaying(false);
      navigate("/explore");
      Message.success(t("common.success"));
    } catch (err) {
      setIsPaying(false);
      //console.log("err", err);
      errorMessage(err);
    }
  };

  const checkApprove = async () => {
    //get approve balance
    if (payAddress !== "0x0000000000000000000000000000000000000000") {
      const approveBalance = await readContract({
        address: payAddress as `0x${string}`,
        abi: erc20ABI,
        chainId: envChainId,
        functionName: "allowance",
        args: [address as `0x${string}`, contractAddress],
      });
      const isNeedApprive = parseFloat(approveBalance.toString()) < parseFloat(payAmount);
      if (isNeedApprive) {
        await approve();
      }
    }
  };
  const approve = async () => {
    const res = await writeContractUtil({
      contractAddress: payAddress,
      abi: erc20ABI,
      functionName: "approve",
      args: [contractAddress, payAmount],
    });
    return res.blockHash;
  };
  const buyContract = async () => {
    await writeContractUtil({
      contractAddress,
      abi: FactotyAbi,
      functionName: "buyInPresale",
      args: [tokenAddress, payAmount],
    });
  };
  return {
    buyInPresale,
    isPaying,
  };
};

export default useBuyInPresale;
