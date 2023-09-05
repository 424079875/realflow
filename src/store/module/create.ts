import {IExecution, IProfile, IStrategies, IVotings} from "@/type/store/create";
import {createSlice} from "@reduxjs/toolkit";
import {
  executionDefaultValue,
  profileDefaultValue,
  strategiesDefaultValue,
  votingsDefaultValue,
} from "../defaultValue/create";
interface ICreateInit {
  currentStep: number;
  maxNextStep: number;
  profile: IProfile;
  network: number;
  strategies: IStrategies;
  proposal: number;
  execution: IExecution;
  voting: IVotings;
  controller: string;
}
const initialState: ICreateInit = {
  currentStep: 0,
  maxNextStep: 0,
  profile: profileDefaultValue,
  network: 123456,
  strategies: strategiesDefaultValue,
  proposal: 0,
  execution: executionDefaultValue,
  voting: votingsDefaultValue,
  controller: "",
};
export const CreateSlice = createSlice({
  name: "create",
  initialState,
  reducers: {
    setCurrentStep: (state, {payload}: {payload: number}) => {
      state.currentStep = payload;
    },
    //step 1
    setMaxNextStep: (state, {payload}: {payload: number}) => {
      state.maxNextStep = payload;
    },
    setProfileItem: (state, {payload}: {payload: Partial<IProfile>}) => {
      state.profile = {
        ...state.profile,
        ...payload,
      };
    },
    // step2
    setNetwork: (state, {payload}: {payload: number}) => {
      state.network = payload;
    },
    //step3
    setStrategiesItem: (state, {payload}: {payload: Partial<IStrategies>}) => {
      state.strategies = {...state.strategies, ...payload};
    },
    //step4
    setProposal: (state, {payload}: {payload: number}) => {
      state.proposal = payload;
    },
    //step5
    setExecutionItem: (state, {payload}: {payload: Partial<IExecution>}) => {
      state.execution = {...state.execution, ...payload};
    },
    // step6
    setVotingItem: (state, {payload}: {payload: Partial<IVotings>}) => {
      state.voting = {...state.voting, ...payload};
    },
    //step7
    setController: (state, {payload}: {payload: string}) => {
      state.controller = payload;
    },
    resetAll: () => initialState,
  },
});
export const {
  setCurrentStep,
  setMaxNextStep,
  setProfileItem,
  setNetwork,
  setStrategiesItem,
  setProposal,
  setExecutionItem,
  setVotingItem,
  setController,
  resetAll,
} = CreateSlice.actions;
export default CreateSlice.reducer;
