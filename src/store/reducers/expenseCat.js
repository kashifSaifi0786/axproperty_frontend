import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import { jsonSort } from "../../utils/commonMethods";
import { Api } from "@mui/icons-material";

const initialState = {
    expenseCat: [],
    expenseCatLoading: false,
  };

export const getExpenseCat = createAsyncThunk("expenseList", async (thunkApi) => {
    try {
      const { data } = await API_AXIOS.get(Api.expenseCat); 
      return jsonSort(data );
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  // console.log("getProjects",getProjects);

  export const expenseCatSlice = createSlice({
    name: "expense",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getExpenseCat.pending, (state) => {
        state.expenseCatLoading = true;
      });
      builder.addCase(getExpenseCat.fulfilled, (state, { payload }) => {
        state.expenseCatLoading = false;
        state.expenseCat = payload;
      });
      builder.addCase(getExpenseCat.rejected, (state) => {
        state.expenseCatLoading = false;
      });
    },
  });