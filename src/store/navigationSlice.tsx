import { createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import navigationConfig from "../config/navigationConfig";
import type { RootReducerState } from ".";

const navigationAdapter = createEntityAdapter<any>({
  selectId: (item) => item.key,
});
const emptyInitialState = navigationAdapter.getInitialState();
const initialState = navigationAdapter.upsertMany(
  emptyInitialState,
  navigationConfig
);
console.log("initialState ::", initialState)

export const { 
  selectAll : selectAllNavigation,
  selectById : selectNavigationById,
 } = navigationAdapter.getSelectors((state: RootReducerState) => state.navigationReducer);


const navigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: {
    setNavigation: navigationAdapter.setAll,
    resetNavigation: (state, action) => initialState,
  },
});
console.log("navigationSlice ::", navigationSlice)

console.log("selectAllNavigation ::", selectAllNavigation)
export const selectNavigation = createSelector([selectAllNavigation], (navigation: any) => {
  console.log("navigation ::", navigation)
  return navigation;
});

export const { setNavigation, resetNavigation } = navigationSlice.actions;
export const navigationSelector = (store: RootReducerState) => store.navigationReducer;
export default navigationSlice.reducer;