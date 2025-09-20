import { configureStore } from "@reduxjs/toolkit";
import navigationReducer from "./navigationSlice";

export const store = configureStore({
  reducer: {
    navigationReducer,
  },
});

// สร้าง RootReducerState ให้ type ถูกต้อง
export type RootReducerState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
