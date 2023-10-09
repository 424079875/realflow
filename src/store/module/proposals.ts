import {
  IContractCall,
  ISendTokenStore,
  ITranstionItem,
} from "@/type/store/proposals/proposalsCreat";
import {createSlice} from "@reduxjs/toolkit";
import {defaultContractCall, defaultSendToken} from "../defaultValue/proposalsCreate";
interface IInit {
  title: string;
  content: string;
  discustion: string;
  sendToken: ISendTokenStore;
  contractCall: IContractCall;
  transtionList: ITranstionItem[];
  isReloadDetail: boolean;
}
const init: IInit = {
  title: "",
  content: "",
  discustion: "",
  sendToken: defaultSendToken,
  contractCall: defaultContractCall,
  transtionList: [],
  isReloadDetail: false,
};
export const proposalsSlice = createSlice({
  name: "proposals",
  initialState: init,
  reducers: {
    setTitle: (state, {payload}: {payload: string}) => {
      state.title = payload;
    },
    setContent: (state, {payload}: {payload: string}) => {
      state.content = payload;
    },
    setDiscustion: (state, {payload}: {payload: string}) => {
      state.discustion = payload;
    },
    setSendTokeItem: (state, {payload}: {payload: Partial<ISendTokenStore>}) => {
      state.sendToken = {
        ...state.sendToken,
        ...payload,
      };
    },
    //contract call
    setContractCallItem: (state, {payload}: {payload: Partial<IContractCall>}) => {
      state.contractCall = {
        ...state.contractCall,
        ...payload,
      };
    },
    setTranstionList: (state, {payload}: {payload: ITranstionItem[]}) => {
      state.transtionList = payload;
    },
    setIsReloadDetail: (state, {payload}: {payload: boolean}) => {
      state.isReloadDetail = payload;
    },
    resetSendToken: (state) => {
      state.sendToken = defaultSendToken;
    },
    resetContractCall: (state) => {
      state.contractCall = defaultContractCall;
    },
  },
});

export const {
  setTitle,
  setContent,
  setDiscustion,
  setSendTokeItem,
  setTranstionList,
  setContractCallItem,
  setIsReloadDetail,
  resetSendToken,
  resetContractCall,
} = proposalsSlice.actions;
export default proposalsSlice.reducer;
