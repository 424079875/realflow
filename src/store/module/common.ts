import {IExplore} from "@/type/explore";
import {createSlice} from "@reduxjs/toolkit";
export interface IFollowItem {
  is_admin: boolean;
  space: string;
  icon_url: string;
}
interface IInit {
  showAside: boolean;
  isPc: boolean;
  followList: IExplore[];
}
const init: IInit = {
  showAside: false,
  isPc: true,
  followList: [],
};
export const CommonSlice = createSlice({
  name: "common",
  initialState: init,
  reducers: {
    setAside: (state, {payload}: {payload: boolean}) => {
      state.showAside = payload;
    },
    setIsPc: (state, {payload}: {payload: boolean}) => {
      state.isPc = payload;
    },
    setFollowList: (state, {payload}: {payload: IExplore[]}) => {
      state.followList = payload;
    },
  },
});

export const {setAside, setIsPc, setFollowList} = CommonSlice.actions;
export default CommonSlice.reducer;
