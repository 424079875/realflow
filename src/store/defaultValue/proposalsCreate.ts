import {IContractCall, ISendTokenStore} from "@/type/store/proposals/proposalsCreat";
import {chainInfo} from "@/utils/constants/global";
const env = import.meta.env.VITE_ENV;
const chain = env === "dev" ? chainInfo["20240727"] : chainInfo["20201022"];
export const defaultSendToken: ISendTokenStore = {
  amout: "",
  defaultToken: chain.weth,
  id: "",
  recipient: "",
  symboal: chain.symbol,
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
