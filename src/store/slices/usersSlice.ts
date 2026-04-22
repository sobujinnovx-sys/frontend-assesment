import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "@/types/user";

interface UsersState {
  users: User[];
}

const initialState: UsersState = {
  users: [],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    registerUser: (state, action: PayloadAction<{ name: string; email: string }>) => {
      const normalizedEmail = action.payload.email.trim().toLowerCase();
      state.users.push({
        id: crypto.randomUUID(),
        name: action.payload.name.trim(),
        email: normalizedEmail,
        registeredAt: new Date().toISOString(),
      });
    },
  },
});

export const { registerUser } = usersSlice.actions;
export default usersSlice.reducer;
