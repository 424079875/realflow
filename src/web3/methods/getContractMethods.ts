import {IValueInput} from "@/type/store/proposals/proposalsCreat";
import getContractAbi from "./getContractAbi";
import {ethers} from "ethers";
export type IInputsItem = {name: string; type: string; components?: IInputsItem[]};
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

export const formatInput = (valueInputs: IInputsItem[]) => {
  return valueInputs.map((item) => {
    const p = {
      label: `${item.name} (${item.type})`,
      type: item.type,
      value: "",
      methodName: item.name,
    };
    if (item.components) {
      return item.components.map((i, index) => {
        return {
          label: `${i.name} (${i.type})`,
          type: i.type,
          value: "",
          methodName: i.name,
          parent: p,
          index: index,
        };
      });
    }
    return p;
  });
};

export const formatValue = (value: string, item: IValueInput, values: IValueInput[]) => {
  const itemTemp = JSON.parse(JSON.stringify(item.parent ?? item));
  const newList = JSON.parse(
    JSON.stringify(
      values,
      (_key, value) => (typeof value === "bigint" ? value.toString() : value), // return everything else unchanged
    ),
  ) as IValueInput[];
  const selectItem = newList.find(
    (inputs) => inputs.methodName === (item.parent ?? item).methodName,
  );
  if (selectItem) {
    if (selectItem.type == "tuple") {
      const childItem = (selectItem.value as IValueInput[]).find(
        (element) => element.methodName === item.methodName,
      );
      if (childItem) {
        childItem.value = value;
      } else {
        const childTemp = JSON.parse(JSON.stringify(item));
        childTemp.value = value;
        (selectItem.value as IValueInput[]).push(childTemp);
      }
    } else {
      selectItem.value = value;
    }
  } else {
    if (itemTemp.type == "tuple") {
      const childTemp = JSON.parse(JSON.stringify(item));
      childTemp.value = value;
      itemTemp.value = [childTemp];
    } else {
      itemTemp.value = value;
    }
    newList.push(itemTemp);
  }
  return newList;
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
