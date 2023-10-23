import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  leads: [],
  leadsLoading: false,
};

export const getLeads = createAsyncThunk("leadList", async (thunkApi) => {
  try {
    const { data } = await axios.get("http://localhost:5000/api/lead", {
      headers: { token: `Bearer ${localStorage.getItem("token")}` },
    });

    return data;
  } catch (err) {
    console.log(err);
    return [];
  }
});

export const leadSlice = createSlice({
  name: "lead",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getLeads.pending, (state) => {
      state.leadsLoading = true;
    });
    builder.addCase(getLeads.fulfilled, (state, { payload }) => {
      state.leadsLoading = false;
      state.leads = payload;
    });
    builder.addCase(getLeads.rejected, (state) => {
      state.leadsLoading = false;
    });
  },
});

// Action creators are generated for each case reducer function
// export const {} = counterSlice.actions;

export default leadSlice.reducer;
