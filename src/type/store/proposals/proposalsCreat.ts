import {IAbiItem} from "@/web3/methods/getContractMethods";

export type ITranstionType = "token" | "nft" | "contract";
export interface ITranstionItem {
  type: ITranstionType;
  info: ISendTokenStore | IContractCall;
  id: string;
}

export interface ISendTokenStore {
  amout: string;
  defaultToken: string;
  id: string;
  recipient: string;
  symboal: string;
}
export interface IValueInput {
  label: string;
  type: string;
  methodName: string;
  value: string | string[] | boolean[] | number[] | IValueInput[];
  parent?: IValueInput;
  index?: number;
}
export interface IContractCall {
  id: string;
  abi: IAbiItem[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  originAbi: any;
  contractAddress: string;
  functionName: string;
  inputList: (IValueInput | IValueInput[])[];
  inputValues: IValueInput[];
}
