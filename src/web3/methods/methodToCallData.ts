import {encodeFunctionData} from "viem";
const methodToCallData = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  abi: any,
  functionName: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  args: any,
  isThrowError: boolean = false,
) => {
  //console.log("args", args);
  //console.log("abi", abi);
  try {
    const data = encodeFunctionData({
      abi: abi,
      functionName: functionName,
      args: args,
    });
    console.log(data);
    return data;
  } catch (err) {
    console.log("err", err);
    if (isThrowError) throw new Error("call data encode error");
  }
  return "";
};

export default methodToCallData;
