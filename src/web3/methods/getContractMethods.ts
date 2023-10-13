import getContractAbi from "./getContractAbi";
import {ethers} from "ethers";
type IInputsItem = {name: string; type: string; components?: IInputsItem[]};
export type IAbiItem = {method: string; inputs: IInputsItem[]};

const paramType2InputItem = (inputs: ethers.utils.ParamType[]) => {
  const intputItems: IInputsItem[] = [];
  inputs.forEach((i) => {
    const inputItem: IInputsItem = {
      name: i.name,
      type: i.type,
    };
    if (i.type == "tuple") {
      inputItem.components = paramType2InputItem(i.components);
    }
    intputItems.push(inputItem);
  });
  return intputItems;
};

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
        const inputList: IInputsItem[] = paramType2InputItem(funcFragment.inputs);
        const methodName = funcFragment.name;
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
