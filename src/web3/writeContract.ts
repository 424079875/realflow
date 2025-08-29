import {
  prepareWriteContract,
  writeContract,
  waitForTransaction,
  getPublicClient,
  getAccount,
} from "@wagmi/core";
// import {parseGwei} from "viem";

export interface IWriteContact {
  contractAddress: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  abi: any;
  functionName: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  args: any[];
  errorMessage?: string;
}
const writeContractUtil = async ({
  contractAddress,
  abi,
  functionName,
  args,
  errorMessage = "Transaction failed",
}: IWriteContact) => {
  const gas = await getPublicClient().estimateContractGas({
    address: contractAddress as `0x${string}`,
    abi: abi,
    functionName: functionName,
    args: args,
    account: getAccount().address as `0x${string}`,
  });
  const {request} = await prepareWriteContract({
    address: contractAddress as `0x${string}`,
    abi: abi,
    functionName: functionName,
    args: args,
    gas: gas,
    // maxFeePerGas: parseGwei("800"),
    // maxPriorityFeePerGas: parseGwei("50"),
  });
  const {hash} = await writeContract(request);
  const receipt = await waitForTransaction({hash});
  //console.log("receipt", receipt);
  if (receipt?.status !== "success") {
    //console.log(receipt);
    throw new Error(errorMessage);
  }
  return receipt;
};

export default writeContractUtil;
