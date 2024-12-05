import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import { jsonSort } from "../../utils/commonMethods";
import { Api } from "@mui/icons-material";

const initialState = {
    ExpensesTeamRole: [],
    ExpensesTeamRoleLoading: false,
  };

export const getExpenseTeam = createAsyncThunk("expenseTeamList", async (thunkApi) => {
    try {
      const { data } = await API_AXIOS.get(Api.ExpensesTeamRole); 
      return jsonSort(data );
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  // console.log("getProjects",getProjects);

  export const expenseTeamSlice = createSlice({
    name: "expenseTeam",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getExpenseTeam.pending, (state) => {
        state.ExpensesTeamRoleLoading = true;
      });
      builder.addCase(getExpenseTeam.fulfilled, (state, { payload }) => {
        state.ExpensesTeamRoleLoading = false;
        state.ExpensesTeamRole = payload;
      });
      builder.addCase(getExpenseTeam.rejected, (state) => {
        state.ExpensesTeamRoleLoading = false;
      });
    },
  });