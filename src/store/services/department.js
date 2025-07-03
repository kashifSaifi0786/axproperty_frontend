import { baseQueryWithAuth } from "./hrmsNotifications";
import Apis from "../../utils/apis";
import { createApi } from "@reduxjs/toolkit/query/react";

export const departmentApi = createApi({
  reducerPath: "departmentList",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Departments"],
  endpoints: (builder) => ({
    getDepartmentData: builder.query({
      query: ({ page = 1, limit, search }) => ({
        url: Apis.departments,
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: ["Departments"],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetDepartmentDataQuery } = departmentApi;

export const departmentDetailsApi = createApi({
  reducerPath: "department",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["departmentDetails"],
  endpoints: (builder) => ({
    getDepartmentDetailsById: builder.query({
      query: (id) => ({
        url: `${Apis.departments}/${id}`,
      }),
      providesTags: ["departmentDetails"],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetDepartmentDetailsByIdQuery } = departmentDetailsApi;
