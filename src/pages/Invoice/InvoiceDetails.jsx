import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { Map, WhatsApp } from "@mui/icons-material";
import { meetingStatus, userTypes } from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import Reschedule from "../../components/Meeting/Reschedule";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { useGetInvoiceDetailsByIdQuery } from "../../store/services/invoiceDetails";

const InvoiceDetails = () => {
  const { id } = useParams();
  console.log("DetailPage", id);
  const { data: invoiceList, refetch } = useGetInvoiceDetailsByIdQuery(id);
  console.log("invoiceList", invoiceList);
  useEffect(() => {
    if (id) {
      refetch();
    }
  }, [id, refetch]);
  return (
    <Box>
      <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
            flexDirection: { xs: "column", md: "row" }, // Stack elements on mobile
          }}
        >
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2.1rem" }, // Responsive font size
              mb: { xs: 2, md: 0 }, // Add margin at the bottom for mobile
            }}
          >
            Invoice
            <Breadcrumbs />
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: { xs: "center", md: "flex-end" }, // Center buttons on mobile
              width: "100%",
              mt: { xs: 2, md: 0 }, // Add margin-top for mobile
              flexWrap: "wrap", // Allow buttons to wrap on smaller screens
              justifyContent: "flex-end", // Ensure buttons are aligned right on larger screens
            }}
          >
            <Button
              variant="contained"
              color="primary"
              sx={{ margin: "10px", minWidth: "120px" }} // Ensure buttons have a minimum width
            >
              Download
            </Button>
            <Button
              variant="contained"
              color="success"
              sx={{ margin: "10px", minWidth: "120px" }} // Ensure buttons have a minimum width
            >
              Received
            </Button>
          </Box>
        </Box>

        {/* {auth?.role !== "sup_admin" && auth?.role !== "sr_manager" ? (
            booking?.status === "pending" ? ( */}

        {/* ) : booking?.status === "approved" ? ( */}
        {/* ) : booking?.status === "rejected" ? (
              <Box sx={{ color: "red" }}>Rejected</Box>
            ) : null
          ) : null} */}

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Invoice Details
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Client Name
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{invoiceList?.data?.clientName}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Developer Name
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{invoiceList?.data?.developer?.name}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Invoice Number
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{invoiceList?.data?.invoiceNo}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Sale Date
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{formatDate(invoiceList?.data?.saleDate)}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Unit Price
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{invoiceList?.data?.unitPrice}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Company Commission
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{invoiceList?.data?.companyCommission}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            VAT %
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{`${invoiceList?.data?.vatPercent}%`}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            VAT Amount
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{invoiceList?.data?.vatAmount}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            VAT Amount Excluded
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :{" "}
            <Box>
              <Box>{invoiceList?.data?.totalExcludedVat}</Box>
            </Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            VAT Amount Included
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :{" "}
            <Box>
              <Box>{invoiceList?.data?.totalIncludedVat}</Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default InvoiceDetails;
