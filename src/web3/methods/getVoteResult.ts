import {GovernorAbi} from "@/utils/constants/assets";
import { chainInfo } from "@/utils/constants/global";
import {readContract} from "@wagmi/core";

const getVoteResult = async (govAddress: string, proposalsId: string, userAddress: string) => {
  const envChainId = chainInfo.chainId;

  const res = (await readContract({
    address: govAddress as `0x${string}`,
    abi: GovernorAbi,
    chainId: envChainId,
    functionName: "getReceipt",
    args: [proposalsId, userAddress],
  })) as {hasVoted: boolean; support: boolean; votes: string};
  console.log("getVoteResult", res.hasVoted);
  return res;
};

export default getVoteResult;
