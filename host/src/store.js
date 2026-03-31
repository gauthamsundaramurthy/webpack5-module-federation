// host/src/store.js
import { configureStore, createSlice } from "@reduxjs/toolkit";

const colorSlice = createSlice({
  name: "color",
  initialState: { value: "white" },
  reducers: {
    setColor: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setColor } = colorSlice.actions;

export const store = configureStore({
  reducer: {
    color: colorSlice.reducer,
  },
});