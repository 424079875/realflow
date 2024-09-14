import {IContractCall, ISendTokenStore} from "@/type/store/proposals/proposalsCreat";
import {chainInfo} from "@/utils/constants/global";

export const defaultSendToken: ISendTokenStore = {
  amout: "",
  defaultToken: chainInfo.weth,
  id: "",
  recipient: "",
  symboal: chainInfo.symbol,
};

export const defaultContractCall: IContractCall = {
  id: "",
  abi: [],
  originAbi: "",
  contractAddress: "",
  functionName: "",
  inputList: [],
  inputValues: [],
};
