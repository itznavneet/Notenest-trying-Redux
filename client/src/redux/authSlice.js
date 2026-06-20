import { createSlice } from '@reduxjs/toolkit';

const storedUser = localStorage.getItem("event-noter-user");
const storedToken = localStorage.getItem("event-noter-token");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      localStorage.setItem("event-noter-user", JSON.stringify(user));
      localStorage.setItem("event-noter-token", token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("event-noter-user");
      localStorage.removeItem("event-noter-token");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;