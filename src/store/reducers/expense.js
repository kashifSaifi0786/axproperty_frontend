import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import { jsonSort } from "../../utils/commonMethods";
import { Api } from "@mui/icons-material";

const initialState = {
    expenses: [],
    expensesLoading: false,
  };

export const getExpense = createAsyncThunk("expenseList", async (thunkApi) => {
    try {
      const { data } = await API_AXIOS.get(Api.expenses); 
      return jsonSort(data );
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  // console.log("getProjects",getProjects);

  export const expenseSlice = createSlice({
    name: "expense",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getExpense.pending, (state) => {
        state.expensesLoading = true;
      });
      builder.addCase(getExpense.fulfilled, (state, { payload }) => {
        state.expensesLoading = false;
        state.expenses = payload;
      });
      builder.addCase(getExpense.rejected, (state) => {
        state.expensesLoading = false;
      });
    },
  });