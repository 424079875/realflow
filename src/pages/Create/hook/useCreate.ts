import useEnvFactoryAddress from "@/Hook/common/useEnvFactoryAddress";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {
  resetAll,
  resetCreating,
  setCreating,
  setIsError,
  setisCreateding,
} from "@/store/module/create";
import {ICreatingStepItem} from "@/type/store/create";
import {FactotyAbi} from "@/utils/constants/assets";
import {formateFutureTimeTimeStamp} from "@/utils/formate/formateTime";
import {uploadJSONToIPFS} from "@/utils/upload-ipfs";
import writeContractUtil from "@/web3/writeContract";
import {useCallback, useMemo, useRef} from "react";
import {formatEther, parseEther} from "viem";
import {readContract} from "@wagmi/core";
import {erc20ABI} from "@wagmi/core";
import {useAccount} from "wagmi";
// import usePayTokenAddress from "@/Hook/common/usePayTokenAddress";
import {useNavigate} from "react-router-dom";
import errorMessage from "@/web3/methods/formateError";
import {Message} from "@/utils/toast";
import usePayTokenAddress2 from "@/Hook/common/usePayTokenAddress2";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import {chainInfo} from "@/utils/constants/global";
import {setfollowAdmin} from "@/api";
import {upDateFollowList} from "@/store/module/common";
import {useTranslation} from "react-i18next";

const strategyAddress = import.meta.env.VITE_STRATEGY_ADDRESS;
const useCreate = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {address} = useAccount();
  const envChainId = chainInfo.chainId;
  const contractAddress = useEnvFactoryAddress();
  const {getSignature} = useSignMessageHandler();
  const {t} = useTranslation();

  // const payAddress = usePayTokenAddress();
  const {payAddress} = usePayTokenAddress2();
  const profile = useAppSelector((state) => state.create.profile);
  const strategies = useAppSelector((state) => state.create.strategies);
  const execution = useAppSelector((state) => state.create.execution);
  const proposal = useAppSelector((state) => state.create.proposal);
  const voting = useAppSelector((state) => state.create.voting);
  const creatingStep = useAppSelector((state) => state.create.creatingStep);
  const ipfsCIDRef = useRef<string>("");
  const creatingStepRef = useRef<ICreatingStepItem[]>(JSON.parse(JSON.stringify(creatingStep)));
  const createInfo = useMemo(() => {
    const timeStamp = formateFutureTimeTimeStamp(
      execution.timeDay,
      execution.timeHours,
      execution.timeMin,
    );
    return {
      strategyReference_: strategies.tokenAddress,
      strategy_: strategyAddress,
      votingPeriod_: voting.maxDuration,
      votingDelay_: voting.delay,
      proposalThreshold_: parseEther(proposal.toString()),
      quorumVotes: parseEther(execution.quorum.toString()),
      timelockDelay: timeStamp,
      metadata: ipfsCIDRef.current,
    };
  }, [ipfsCIDRef, strategies, execution, proposal, voting]);
  const updateProfile = useCallback(async () => {
    const ipfsCID = await uploadJSONToIPFS(profile);
    ipfsCIDRef.current = ipfsCID;
    const newStep = JSON.parse(JSON.stringify(creatingStepRef.current));
    newStep[0].state = 2;
    newStep[1].state = 2;
    newStep[2].state = 0;
    dispatch(setCreating(newStep));
    creatingStepRef.current = newStep;
  }, [profile, dispatch]);
  const createGov = async () => {
    try {
      console.log(getSignature(import.meta.env.VITE_SIGN_DATA));
      //console.log(createInfo);
      //step1 approve
      await checkApprove();
      //step2 upload metadata
      await updateProfile();
      // step3
      await createGovContract();

      navigate("/explore");
      Message.success(t("create.success"));
      setTimeout(() => {
        dispatch(resetAll());
        dispatch(setisCreateding(false));
      }, 1000);
    } catch (err) {
      //console.log("err", err);
      errorMessage(err);
      const newStep = JSON.parse(JSON.stringify(creatingStepRef.current)) as ICreatingStepItem[];
      //console.log("newStep", newStep);
      const index = newStep.findIndex((item) => item.state === 0);
      //console.log("index", index);
      newStep[index].state = 3;
      dispatch(setCreating(newStep));
      dispatch(setIsError(true));
      setTimeout(() => {
        dispatch(setisCreateding(false));
        dispatch(resetCreating());
      }, 10000);
    }
  };
  const getCreateGovCost = async () => {
    //get createGovCost count
    const res = (await readContract({
      address: contractAddress,
      abi: FactotyAbi,
      chainId: envChainId,
      functionName: "createGovCost",
    })) as bigint;
    const needGovCost = formatEther(res);
    return needGovCost;
  };

  const checkApprove = async () => {
    //console.log("start check approve");
    // get need pay token  count
    const needGovCost = await getCreateGovCost();
    //console.log("needGovCost", needGovCost);
    //get approve balance
    let hash = "";
    if (payAddress !== "0x0000000000000000000000000000000000000000") {
      const approveBalance = await readContract({
        address: payAddress as `0x${string}`,
        abi: erc20ABI,
        chainId: envChainId,
        functionName: "allowance",
        args: [address as `0x${string}`, contractAddress],
      });
      const allowBalance = formatEther(approveBalance);
      //console.log("allowBalance", allowBalance);
      const isNeedApprive = parseFloat(allowBalance) < parseFloat(needGovCost);
      if (isNeedApprive) {
        hash = await approve(needGovCost);
      }
    }
    const newStep = JSON.parse(JSON.stringify(creatingStepRef.current));
    //console.log(newStep);
    newStep[0].state = 2;
    newStep[0].hash = hash;
    newStep[1].state = 0;
    dispatch(setCreating(newStep));
    creatingStepRef.current = newStep;
  };
  const approve = async (needGovCost: string) => {
    const res = await writeContractUtil({
      contractAddress: payAddress,
      abi: erc20ABI,
      functionName: "approve",
      args: [contractAddress, parseEther(needGovCost)],
    });
    return res.blockHash;
  };
  const createGovContract = async () => {
    const receipt = await writeContractUtil({
      contractAddress,
      abi: FactotyAbi,
      functionName: "createGov",
      args: [
        createInfo.strategyReference_,
        createInfo.strategy_,
        createInfo.votingPeriod_,
        createInfo.votingDelay_,
        createInfo.proposalThreshold_,
        createInfo.quorumVotes,
        createInfo.timelockDelay,
        ipfsCIDRef.current,
      ],
    });
    //console.log("receipt", receipt);
    const newStep = JSON.parse(JSON.stringify(creatingStepRef.current));
    newStep[0].state = 2;
    newStep[1].state = 2;
    newStep[2].state = 2;
    newStep[2].hash = receipt.transactionHash;
    dispatch(setCreating(newStep));
    creatingStepRef.current = newStep;
    setfollowAdmin({
      sig: getSignature(),
      space: receipt.transactionHash,
      follower: address,
    }).then(() => {
      dispatch(upDateFollowList());
    });
  };
  return {
    createGov,
  };
};

export default useCreate;
