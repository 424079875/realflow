import {readContract, fetchBalance, fetchBlockNumber} from "@wagmi/core";
import {VotesCompAbi} from "@/utils/constants/assets";
import writeContractUtil from "@/web3/writeContract";
import errorMessage from "../formateError";
import {formatEther} from "viem";
import fetchEnvChainId from "@/utils/method/fetchEnvChainId";

let delegateCount = 0;
const getPastVotes = async (voteTokenAddress: string, userAddress: string, blockNumber: string) => {
  // const voteTokenAddress = "0x71953E69CE6f3A41dfAc66D6e51F61BD6157bA2f";
  let vote = "0";
  const blockNumberTemp = await fetchBlockNumber();
  if (!blockNumber || parseInt(blockNumberTemp.toString()) < parseInt(blockNumber)) {
    blockNumber = (parseInt(blockNumberTemp.toString()) - 2).toString();
  }
  try {
    // get votes
    vote = await getVote(voteTokenAddress, userAddress, blockNumber);
    //console.log("vote", vote);
    if (vote === "0") {
      //get user is delegate
      const delegatee = await getDelegatee(voteTokenAddress, userAddress);
      //console.log(delegatee, delegatee);
      if (delegatee !== "0x0000000000000000000000000000000000000000") return "0";
      //get balance
      const balance = await fetchBalance({
        address: userAddress as `0x${string}`,
        token: voteTokenAddress as `0x${string}`,
      });
      const balanceNumber = parseFloat(balance.formatted);
      //console.log("balanceNumber", balanceNumber);
      if (balanceNumber === 0) return "0";
      // add delegatee
      if (delegateCount == 0) {
        delegateCount++;
        await writeDelegatee(voteTokenAddress, userAddress);
        delegateCount--;
      }

      let whereCount = 6;
      while (whereCount > 0) {
        vote = await getVote(voteTokenAddress, userAddress, blockNumber);
        if (vote === "0") {
          whereCount = whereCount - 1;
        } else {
          whereCount = 0;
        }
      }
    }
  } catch (err) {
    errorMessage(err);
  }
  return vote;
};
const getVote = async (voteTokenAddress: string, userAddress: string, blockNumber: string) => {
  const envChainId = fetchEnvChainId();
  const res = (await readContract({
    address: voteTokenAddress as `0x${string}`,
    abi: VotesCompAbi,
    chainId: envChainId,
    functionName: "getPastVotes",
    args: [userAddress, blockNumber],
  })) as bigint;
  const voteCount = formatEther(res);
  return voteCount;
};
const writeDelegatee = async (voteTokenAddress: string, delegateeAddress: string) => {
  const res = await writeContractUtil({
    contractAddress: voteTokenAddress as `0x${string}`,
    abi: VotesCompAbi,
    functionName: "delegate",
    args: [delegateeAddress],
  });
  return res.blockHash;
};

export const getDelegatee = async (voteTokenAddress: string, userAddress: string) => {
  const envChainId = fetchEnvChainId();
  const res = await readContract({
    address: voteTokenAddress as `0x${string}`,
    abi: VotesCompAbi,
    chainId: envChainId,
    functionName: "delegates",
    args: [userAddress],
  });
  return res;
};

export default getPastVotes;
