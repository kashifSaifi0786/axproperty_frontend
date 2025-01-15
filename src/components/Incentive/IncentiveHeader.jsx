import { Box, Button } from "@mui/material";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import LeadDrop from "../Lead/LeadDrop";

const IncentiveHeader = () => {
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
          Incentive
          <Breadcrumbs />
        </Box>
        {true && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* <LeadDrop value={leadType} setValue={setLeadType} /> */}
            <CloseAdvance />
            <Link to={`/team-incentive`}>
              <Button variant="contained" color="custom">
                Team Incentive
              </Button>
            </Link>
          </Box>
        )}
      </Box>
    </>
  );
};

export default IncentiveHeader;
