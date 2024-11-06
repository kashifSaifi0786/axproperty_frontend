import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_AXIOS } from "../../http/interceptor";
import { jsonSort } from "../../utils/commonMethods";

const initialState = {
    projects: [],
    projectsLoading: false,
  };

export const getProjects = createAsyncThunk("projectList", async (thunkApi) => {
    try {
      const { data } = await API_AXIOS.get(`https://axproperty-api-project-branch.onrender.com/api/project`);
      return jsonSort(data );
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  // console.log("getProjects",getProjects);

  export const leadSlice = createSlice({
    name: "project",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(getProjects.pending, (state) => {
        state.projectsLoading = true;
      });
      builder.addCase(getProjects.fulfilled, (state, { payload }) => {
        state.projectsLoading = false;
        state.projects = payload;
      });
      builder.addCase(getProjects.rejected, (state) => {
        state.projectsLoading = false;
      });
    },
  });