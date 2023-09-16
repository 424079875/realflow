import {prepareWriteContract, writeContract, waitForTransaction} from "@wagmi/core";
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
  const {request} = await prepareWriteContract({
    address: contractAddress as `0x${string}`,
    abi: abi,
    functionName: functionName,
    args: args,
  });
  //console.log(request);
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
