import {createSlice} from "@reduxjs/toolkit";
interface IFollowItem {
  is_admin: boolean;
  space: string;
}
interface IInit {
  showAside: boolean;
  followList: IFollowItem[];
}
const init: IInit = {
  showAside: false,
  followList: [],
};
export const CommonSlice = createSlice({
  name: "common",
  initialState: init,
  reducers: {
    setAside: (state, {payload}: {payload: boolean}) => {
      state.showAside = payload;
    },
    setFollowList: (state, {payload}: {payload: IFollowItem[]}) => {
      state.followList = payload;
    },
  },
});

export const {setAside, setFollowList} = CommonSlice.actions;
export default CommonSlice.reducer;
