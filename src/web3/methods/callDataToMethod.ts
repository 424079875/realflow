import {decodeFunctionData} from "viem";
import {IInputsItem, getContractMethods} from "./getContractMethods";

const callDataToMethod = async (callData: string, contractAddress: string) => {
  // get abi
  let functionName = "";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let args: any[] = [];
  try {
    const {abi: abis, originAbi} = await getContractMethods(contractAddress);
    const {functionName: name, args: argList} = decodeFunctionData({
      abi: JSON.parse(originAbi),
      data: callData as `0x${string}`,
    });
    let inputs: IInputsItem[] = [];
    const abi = abis.find((abi) => abi.method == name);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    inputs = abi?.inputs || ([] as any);
    functionName = name;
    args = argList;
    return {
      functionName,
      args,
      inputs: inputs,
    };
  } catch (err) {
    console.log("err", err);
    return {
      functionName,
      args,
      inputs: [],
    };
  }
};

export default callDataToMethod;
