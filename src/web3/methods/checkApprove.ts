import {readContract, getAccount, fetchBalance} from "@wagmi/core";
import {formatEther, parseEther} from "viem/utils";
import writeContractUtil from "../writeContract";
import fetchEnvChainId from "@/utils/method/fetchEnvChainId";
export const checkApprove = async (
  contractAddress: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  abi: any,
  amout: string,
  approveAddress: string,
) => {
  const {address} = getAccount();
  const envChainId = fetchEnvChainId();
  //check payToken balance
  const balance = await fetchBalance({
    address: address as unknown as `0x${string}`,
    token: contractAddress as `0x${string}`,
  });
  const balanceNumber = balance.formatted;
  if (parseFloat(balanceNumber) < parseFloat(amout)) {
    throw "token balance is not enough";
  }
  //console.log("start check approve");
  //get approve balance
  const approveBalance = (await readContract({
    address: contractAddress as `0x${string}`,
    abi: abi,
    chainId: envChainId,
    functionName: "allowance",
    args: [address as `0x${string}`, approveAddress],
  })) as unknown as bigint;
  const allowBalance = formatEther(approveBalance);
  //console.log("allowBalance", allowBalance);
  const isNeedApprive = parseFloat(allowBalance) < parseFloat(amout);
  let hash = "";
  if (isNeedApprive) {
    hash = await approve(amout, contractAddress, abi, approveAddress);
  }
  return hash;
};

const approve = async (
  amout: string,
  contractAddress: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  abi: any,
  approveAddress: string,
) => {
  const res = await writeContractUtil({
    contractAddress: contractAddress,
    abi: abi,
    functionName: "approve",
    args: [approveAddress, parseEther(amout)],
  });
  return res.transactionHash;
};
