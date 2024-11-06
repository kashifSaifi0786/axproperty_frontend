import { Box, Button } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import LeadDrop from "../Lead/LeadDrop";

const PaymentHeader = ({ leadType, setLeadType }) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" } }}>
          Payments
          <Breadcrumbs />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}></Box>
      </Box>
    </>
  );
};

export default PaymentHeader;
