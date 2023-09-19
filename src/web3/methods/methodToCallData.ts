import {encodeFunctionData} from "viem";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const methodToCallData = (abi: any, functionName: string, args: any) => {
  //console.log("args", args);
  //console.log("abi", abi);
  try {
    const data = encodeFunctionData({
      abi: abi,
      functionName: functionName,
      args: args,
    });
    //console.log(data);
    return data;
  } catch (err) {
    //console.log("err", err);
  }
  return "";
};

export default methodToCallData;
