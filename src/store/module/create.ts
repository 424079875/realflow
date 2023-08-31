import {IProfile} from "@/type/store/create";
import {createSlice} from "@reduxjs/toolkit";
import {profileDefaultValue} from "../defaultValue/create";
interface ICreateInit {
  currentStep: number;
  maxNextStep: number;
  profile: IProfile;
  network: number;
}
const initialState: ICreateInit = {
  currentStep: 0,
  maxNextStep: 0,
  profile: profileDefaultValue,
  network: 123456,
};
export const CreateSlice = createSlice({
  name: "create",
  initialState,
  reducers: {
    setCurrentStep: (state, {payload}: {payload: number}) => {
      state.currentStep = payload;
    },
    setMaxNextStep: (state, {payload}: {payload: number}) => {
      state.maxNextStep = payload;
    },
    setProfileItem: (state, {payload}: {payload: Partial<IProfile>}) => {
      state.profile = {
        ...state.profile,
        ...payload,
      };
    },
    setNetwork: (state, {payload}: {payload: number}) => {
      state.network = payload;
    },
    resetAll: () => initialState,
  },
});
export const {setCurrentStep, setMaxNextStep, setProfileItem, setNetwork, resetAll} =
  CreateSlice.actions;
export default CreateSlice.reducer;
