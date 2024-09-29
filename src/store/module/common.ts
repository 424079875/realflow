import {getFollowList} from "@/api";
import {getGovernorOverviewByHash} from "@/graph";
import {IExplore} from "@/type/explore";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {getAccount} from "@wagmi/core";
export interface IFollowItem {
  is_admin: boolean;
  space: string;
  icon_url: string;
}
interface IInit {
  showAside: boolean;
  followList: IExplore[];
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
    setFollowList: (state, {payload}: {payload: IExplore[]}) => {
      state.followList = payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(upDateFollowList.fulfilled, (state, action) => {
      state.followList = action.payload;
    });
  },
});
// 获取用户信息列表
export const upDateFollowList = createAsyncThunk("upDateFollowList", async () => {
  const res = await getFollowList({follower: getAccount().address});
  if (res.data) {
    const promises = res.data.map(async (item: IFollowItem) => {
      const followDetail = await getGovernorOverviewByHash(item.space);

      const metadataInfo = await getMetadataInfo(followDetail[0].metadata);
      const result: IExplore = {
        ...followDetail[0],
        metadata: metadataInfo,
      };
      return result;
    });

    // 等待所有 promises 完成
    const results = await Promise.all(promises);
    return results;
  } else {
    return [];
  }
});
export const {setAside, setFollowList} = CommonSlice.actions;
export default CommonSlice.reducer;
