import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import { jsonSort } from "../../utils/commonMethods";
import { Api } from "@mui/icons-material";

const initialState = {
    incentives: [],
    incentiveLoading: false,
  };

export const getIncentive = createAsyncThunk("incentiveList", async (thunkApi) => {
    try {
      const { data } = await API_AXIOS.get(Api.incentives);
      return jsonSort(data );
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  console.log("getIncentive",getIncentive);

  export const invoiceSlice = createSlice({
    name: "incentive",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getIncentive.pending, (state) => {
        state.incentiveLoading = true;
      });
      builder.addCase(getIncentive.fulfilled, (state, { payload }) => {
        state.incentiveLoading = false;
        state.incentives = payload;
      });
      builder.addCase(getIncentive.rejected, (state) => {
        state.incentiveLoading = false;
      });
    },
  });