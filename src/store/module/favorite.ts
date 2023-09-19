import {createSlice} from "@reduxjs/toolkit";
export interface IFavorite {
  id: string;
  avatar: string;
}
interface IInit {
  list: IFavorite[];
}
const initialState: IInit = {
  list: JSON.parse(localStorage.getItem("favoriteList") || "[]"),
};
export const FavoriteSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addFavorite: (state, {payload}: {payload: IFavorite}) => {
      const newList = [...state.list];
      newList.unshift(payload);
      localStorage.setItem("favoriteList", JSON.stringify(newList));
      state.list = newList;
    },
    removeFavorite: (state, {payload}: {payload: IFavorite}) => {
      const list = [...state.list];
      const newList = list.filter((item) => item.id !== payload.id);
      localStorage.setItem("favoriteList", JSON.stringify(newList));
      state.list = newList;
    },
  },
});
export const {addFavorite, removeFavorite} = FavoriteSlice.actions;
export default FavoriteSlice.reducer;
