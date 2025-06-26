import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  menu: true,
};
export const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {
    setMenu: (state, action) => {
      state.menu = action.payload;
    },
  },
});
export const { setMenu } = commonSlice.actions;
export default commonSlice.reducer;
