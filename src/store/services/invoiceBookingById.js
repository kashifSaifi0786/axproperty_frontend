import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuth } from "./hrmsNotifications";
import Apis from "../../utils/apis";

export const invoiceBookingById = createApi({
  reducerPath: "invoiceBooking",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["InvoiceBookingDetail"],
  endpoints: (builder) => ({
    getInvoiceBookingDetailById: builder.query({
      query: (id) => ({
        url: `${Apis.invoiceBookingById}/${id}`,
      }),
      providesTags: ["InvoiceBookingDetail"],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { usegetInvoiceBookingDetailByIdQuery } = invoiceBookingById;
