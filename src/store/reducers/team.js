import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  teams: [],
  teamsLoading: false,
};

export const getTeams = createAsyncThunk("teamList", async (thunkApi) => {
  try {
    const { data } = await axios.get("http://localhost:5000/api/team", {
      headers: { token: `Bearer ${localStorage.getItem("token")}` },
    });

    return data;
  } catch (err) {
    console.log(err);
    return [];
  }
});

export const teamSlice = createSlice({
  name: "lead",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getTeams.pending, (state) => {
      state.teamsLoading = true;
    });
    builder.addCase(getTeams.fulfilled, (state, { payload }) => {
      state.teamsLoading = false;
      state.teams = payload;
    });
    builder.addCase(getTeams.rejected, (state) => {
      state.teamsLoading = false;
    });
  },
});

// Action creators are generated for each case reducer function
// export const {} = counterSlice.actions;

export default teamSlice.reducer;
