import getContractAbi from "./getContractAbi";
import {ethers} from "ethers";
type IInputsItem = {name: string; type: string};
export type IAbiItem = {method: string; inputs: IInputsItem[]};
export const getContractMethods = async (address: string) => {
  const abi = await getContractAbi(address);
  //console.log("abi", abi);
  const metholdList: IAbiItem[] = [];
  if (abi) {
    const contractInterface = new ethers.utils.Interface(abi);
    // //console.log(contractInterface.functions);
    contractInterface.fragments.forEach((funcFragment) => {
      if (funcFragment.type === "function" && !funcFragment.format("full").includes("view")) {
        // //console.log("log",funcFragment.format('full').includes("view"));
        const inputList: IInputsItem[] = [];
        const methodName = funcFragment.name;
        funcFragment.inputs.forEach((input) => {
          inputList.push({
            name: input.name,
            type: input.type,
          });
        });
        metholdList.push({
          method: methodName,
          inputs: inputList,
        });
      }
    });
  }
  return {
    abi: metholdList,
    originAbi: abi,
  };
};
