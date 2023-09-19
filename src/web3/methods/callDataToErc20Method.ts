import {erc20ABI} from "wagmi";
import {decodeFunctionData} from "viem";

const callDataToErc20Method = (callData: string, contractAddress: string) => {
  // get abi
  let functionName = "";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let args: any[] = [];
  console.log("callDataToErc20Method", contractAddress);
  try {
    const {functionName: name, args: argList} = decodeFunctionData({
      abi: erc20ABI,
      data: callData as `0x${string}`,
    });
    functionName = name;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args = argList as unknown as any[];
    console.log("functionName", functionName);
    console.log("args", args);
    return {
      functionName,
      args,
    };
  } catch (err) {
    console.log("err");
    return {
      functionName,
      args,
    };
  }
};

export default callDataToErc20Method;
