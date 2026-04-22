import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "@/store/slices/usersSlice";
import authReducer from "@/store/slices/authSlice";
import examsReducer from "@/store/slices/examsSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    auth: authReducer,
    exams: examsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
