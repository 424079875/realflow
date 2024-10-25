import {ICreatingStepItem, IExecution, IProfile, IStrategies, IVotings} from "@/type/store/create";
import {createSlice} from "@reduxjs/toolkit";
import {
  creatingStepDefaultValue,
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
  proposal: string;
  execution: IExecution;
  voting: IVotings;
  controller: string;
  creatingStep: ICreatingStepItem[];
  currentCreatingStep: number;
  isCreading: boolean;
  isError: boolean;
  minDuration: number;
  maxDuration: number;
}
const initialState: ICreateInit = {
  currentStep: 0,
  isCreading: false,
  maxNextStep: 0,
  profile: profileDefaultValue,
  network:
    import.meta.env.VITE_ENV == "dev"
      ? import.meta.env.VITE_TESTNET_CHAIN_ID
      : import.meta.env.VITE_MAINNET_CHAIN_ID,
  strategies: strategiesDefaultValue,
  proposal: "0",
  execution: executionDefaultValue,
  voting: votingsDefaultValue,
  controller: import.meta.env.VITE_STRATEGY_ADDRESS,
  creatingStep: creatingStepDefaultValue,
  currentCreatingStep: 0,
  isError: false,
  minDuration: 5760,
  maxDuration: 80640,
};
export const CreateSlice = createSlice({
  name: "create",
  initialState,
  reducers: {
    setCurrentStep: (state, {payload}: {payload: number}) => {
      state.currentStep = payload;
    },
    setisCreateding: (state, {payload}: {payload: boolean}) => {
      state.isCreading = payload;
    },
    setMaxNextStep: (state, {payload}: {payload: number}) => {
      state.maxNextStep = payload;
    },
    //step 1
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
    setProposal: (state, {payload}: {payload: string}) => {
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
    //creating
    setCreating: (state, {payload}: {payload: ICreatingStepItem[]}) => {
      state.creatingStep = payload;
    },
    setCurrentCreatingStep: (state, {payload}: {payload: number}) => {
      state.currentCreatingStep = payload;
    },
    setIsError: (state, {payload}: {payload: boolean}) => {
      state.isError = payload;
    },
    setMinDuration: (state, {payload}: {payload: number}) => {
      state.minDuration = payload;
    },
    setMaxDuration: (state, {payload}: {payload: number}) => {
      state.maxDuration = payload;
    },
    resetAll: () => initialState,
    resetCreating: (state) => {
      state.creatingStep = creatingStepDefaultValue;
    },
  },
});
export const {
  setCurrentStep,
  setMaxNextStep,
  setisCreateding,
  setProfileItem,
  setNetwork,
  setStrategiesItem,
  setProposal,
  setExecutionItem,
  setVotingItem,
  setController,
  setCreating,
  setCurrentCreatingStep,
  resetCreating,
  setMinDuration,
  setMaxDuration,
  setIsError,
  resetAll,
} = CreateSlice.actions;
export default CreateSlice.reducer;
