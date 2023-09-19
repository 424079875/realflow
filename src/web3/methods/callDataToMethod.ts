import getContractAbi from "./getContractAbi";
import {decodeFunctionData} from "viem";

const callDataToMethod = async (callData: string, contractAddress: string) => {
  // get abi
  let functionName = "";
  let args: string[] = [];
  console.log("contractAddress", contractAddress);
  try {
    const Abi = await getContractAbi(contractAddress);
    console.log("abi", Abi);
    const {functionName: name, args: argList} = decodeFunctionData({
      abi: JSON.parse(Abi),
      data: callData as `0x${string}`,
    });
    functionName = name;
    args = argList as string[];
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

export default callDataToMethod;
