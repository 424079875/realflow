import {GovernorAbi} from "@/utils/constants/assets";
import fetchEnvChainId from "@/utils/method/fetchEnvChainId";
import {readContract} from "@wagmi/core";

const getVoteResult = async (govAddress: string, proposalsId: string, userAddress: string) => {
  const envChainId = fetchEnvChainId();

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
