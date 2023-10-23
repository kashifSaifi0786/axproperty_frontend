import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  users: [],
  usersLoading: false,
};

export const getUsers = createAsyncThunk("usersList", async (thunkApi) => {
  try {
    const { data } = await axios.get("http://localhost:5000/api/user", {
      headers: { token: `Bearer ${localStorage.getItem("token")}` },
    });

    return data;
  } catch (err) {
    console.log(err);
    return [];
  }
});

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUsers.pending, (state) => {
      state.usersLoading = true;
    });
    builder.addCase(getUsers.fulfilled, (state, { payload }) => {
      state.usersLoading = false;
      console.log(payload);
      state.users = payload;
    });
    builder.addCase(getUsers.rejected, (state) => {
      state.usersLoading = false;
    });
  },
});

// Action creators are generated for each case reducer function
// export const {} = counterSlice.actions;

export default userSlice.reducer;
