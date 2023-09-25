import {IChain} from "@/type/common";
import {VotesCompAbi} from "@/utils/constants/assets";
import {readContract} from "@wagmi/core";

const checkIsVote = async (address: string, chinId: IChain) => {
  //console.log("start react vote");
  console.log("address", address);
  const data = await readContract({
    address: address as `0x${string}`,
    abi: VotesCompAbi,
    functionName: "getPastTotalSupply",
    chainId: chinId,
    args: [1],
  });
  console.log("checkIsVote", data);
};

export default checkIsVote;
