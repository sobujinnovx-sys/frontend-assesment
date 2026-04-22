import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  currentUserEmail: string | null;
}

const initialState: AuthState = {
  currentUserEmail: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.currentUserEmail = action.payload;
    },
    logout: (state) => {
      state.currentUserEmail = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
