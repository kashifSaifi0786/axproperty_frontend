import { Box, Button } from "@mui/material";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumbs from "../../Breadcrumbs/Breadcrumbs";

const ReferralHeader = () => {
  const location = useLocation();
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
          Referral
          <Breadcrumbs />
        </Box>
      </Box>
    </>
  );
};

export default ReferralHeader;
