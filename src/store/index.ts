import {configureStore} from "@reduxjs/toolkit";
import CreateSlice from "./module/create";
import FavoriteSlice from "./module/favorite";
import ProposalsSlice from "./module/proposals";
import CommonSlice from "./module/common";
export const store = configureStore({
  reducer: {
    create: CreateSlice,
    favorite: FavoriteSlice,
    proposals: ProposalsSlice,
    common: CommonSlice,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
