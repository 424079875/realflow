import {configureStore} from "@reduxjs/toolkit";
import CreateSlice from "./module/create";
import FavoriteSlice from "./module/favorite";
export const store = configureStore({
  reducer: {
    create: CreateSlice,
    favorite: FavoriteSlice,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
