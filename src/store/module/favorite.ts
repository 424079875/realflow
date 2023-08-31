import {createSlice} from "@reduxjs/toolkit";
interface IFavorite {
  id: number;
  avatar: string;
}
interface IInit {
  list: IFavorite[];
}
const initialState: IInit = {
  list: JSON.parse(localStorage.getItem("favorite") || "[]"),
};
export const FavoriteSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addFavorite: (state, {payload}: {payload: IFavorite}) => {
      const newList = [...state.list];
      newList.unshift(payload);
      localStorage.setItem("favorite", JSON.stringify(newList));
      state.list = newList;
    },
    removeFavorite: (state, {payload}: {payload: IFavorite}) => {
      const list = [...state.list];
      const newList = list.filter((item) => item.id !== payload.id);
      localStorage.setItem("favorite", JSON.stringify(newList));
      state.list = newList;
    },
  },
});
export const {addFavorite, removeFavorite} = FavoriteSlice.actions;
export default FavoriteSlice.reducer;
