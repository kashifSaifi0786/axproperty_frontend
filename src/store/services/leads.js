import { createApi } from "@reduxjs/toolkit/query/react";
import Apis from "../../utils/apis";
import { baseQueryWithAuth } from "./hrmsNotifications";

export const leadApi = createApi({
  reducerPath: "lead",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Leads"],
  endpoints: (builder) => ({
    getLeadsData: builder.query({
      query: ({
        //page = 1,
        paginationModel,
        //search,
        
      }) => ({  
        url: Apis.leads,
        params: {
          //page,
          page: paginationModel?.page + 1,
          //search,
          
        },
      }),
      providesTags: ["Leads"],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetLeadsDataQuery } = leadApi;
