import {erc20ABI} from "wagmi";
import {decodeFunctionData} from "viem";

const callDataToErc20Method = (callData: string) => {
  // get abi
  let functionName = "";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let args: any[] = [];
  try {
    const {functionName: name, args: argList} = decodeFunctionData({
      abi: erc20ABI,
      data: callData as `0x${string}`,
    });
    functionName = name;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args = argList as unknown as any[];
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
