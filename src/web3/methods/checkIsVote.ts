import {VotesCompAbi} from "@/utils/constants/assets";
import {readContract} from "@wagmi/core";

const checkIsVote = async (address: string) => {
  //console.log("start react vote");

  const data = await readContract({
    address: address as `0x${string}`,
    abi: VotesCompAbi,
    functionName: "getPastTotalSupply",
    args: [1],
  });
  console.log("checkIsVote", data);
};

export default checkIsVote;
