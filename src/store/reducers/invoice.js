import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import { jsonSort } from "../../utils/commonMethods";
import { Api } from "@mui/icons-material";

const initialState = {
    invoices: [],
    invoiceLoading: false,
  };

export const getInvoice = createAsyncThunk("invoiceList", async (thunkApi) => {
    try {
      const { data } = await API_AXIOS.get(Api.invoices);
      return jsonSort(data );
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  console.log("getProjects",getInvoice);

  export const invoiceSlice = createSlice({
    name: "invoice",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getInvoice.pending, (state) => {
        state.invoiceLoading = true;
      });
      builder.addCase(getInvoice.fulfilled, (state, { payload }) => {
        state.invoiceLoading = false;
        state.projects = payload;
      });
      builder.addCase(getInvoice.rejected, (state) => {
        state.invoiceLoading = false;
      });
    },
  });