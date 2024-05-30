import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuth } from "./hrmsNotifications";
import Apis from "../../utils/apis";

export const leadsApi = createApi({
  reducerPath: "lead",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Lead"],
  endpoints: (builder) => ({
    getLeadData: builder.query({
      query: ({ type = "lead" }) => ({
        url: Apis.leads,
        params: {
          type,
        },
      }),
      providesTags: ["Lead"],
      // transformResponse: (res) => res,
      keepUnusedDataFor: 180,
    }),
  }),
});

export const { useGetLeadDataQuery } = leadsApi;
