import {GovernorAbi} from "@/utils/constants/assets";
import {readContract} from "@wagmi/core";

const getVoteResult = async (govAddress: string, proposalsId: string, userAddress: string) => {
  const res = (await readContract({
    address: govAddress as `0x${string}`,
    abi: GovernorAbi,
    functionName: "getReceipt",
    args: [proposalsId, userAddress],
  })) as {hasVoted: boolean; support: boolean; votes: string};
  console.log("getVoteResult", res.hasVoted);
  return res;
};

export default getVoteResult;
