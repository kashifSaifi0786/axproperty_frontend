import { Box, Button } from "@mui/material";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import LeadDrop from "../Lead/LeadDrop";

const TeamIncentiveHeader = ({openInfo = () => {}}) => {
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
          Team Incentive
          <Breadcrumbs />
        </Box>
        {true && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* <LeadDrop value={leadType} setValue={setLeadType} /> */}
            <CloseAdvance />
            <Button
              variant="contained"
              color="info"
              sx={{
                bgcolor: "#e6e6e6ff",
                fontWeight: "bold",
                py: "8px",
                px: "45px",
                color: "#000000",
                "&:hover": {
                  bgcolor: "#BFBFBF",
                },
                "@media(max-width: 600px)": {
                  py: "2px",
                  px: "20px",
                },
                marginRight: "10px",
                boxShadow: "none",
              }}
              onClick={() => openInfo()}
            >
              Info
            </Button>
            <Link to={`/incentive`}>
              <Button variant="contained" color="custom">
                Incentive
              </Button>
            </Link>
          </Box>
        )}
      </Box>
    </>
  );
};

export default TeamIncentiveHeader;
