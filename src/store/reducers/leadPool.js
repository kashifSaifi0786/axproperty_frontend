import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { jsonSort } from "../../utils/commonMethods";

const initialState = {
  leadPool: [],
  leadPoolLoading: false,
};

export const getLeadPool = createAsyncThunk("leadPoolList", async (thunkApi) => {
  try {
    const { data } = await API_AXIOS.get(Apis.leadPool);

    return jsonSort(data, "updatedAt");
  } catch (err) {
    console.log(err);
    return [];
  }
});

export const leadPoolSlice = createSlice({
    name: "leadPool",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getLeadPool.pending, (state) => {
        state.leadPoolLoading = true;
      });
      builder.addCase(getLeadPool.fulfilled, (state, { payload }) => {
        state.leadPoolLoading = false;
        state.leadPool = payload;
      });
      builder.addCase(getLeadPool.rejected, (state) => {
        state.leadPoolLoading = false;
      });
    },
  });