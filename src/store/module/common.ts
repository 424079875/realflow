import {createSlice} from "@reduxjs/toolkit";

interface IInit {
  showAside: boolean;
}
const init: IInit = {
  showAside: false,
};
export const CommonSlice = createSlice({
  name: "common",
  initialState: init,
  reducers: {
    setAside: (state, {payload}: {payload: boolean}) => {
      state.showAside = payload;
    },
  },
});

export const {setAside} = CommonSlice.actions;
export default CommonSlice.reducer;
