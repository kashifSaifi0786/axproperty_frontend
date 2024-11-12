import { Box, Button } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import LeadDrop from "./LeadDrop";

let style = {
  "@media(max-width: 600px)": {
    fontSize: "13px",
    padding: "5px 20px",
  },
};

const Header = ({ leadType, setLeadType }) => {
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
          Leads
          <Breadcrumbs />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <LeadDrop value={leadType} setValue={setLeadType} />
          <CloseAdvance />
          <Link to={`/leads?leadpool=${true}`}>
            <Button variant="contained" color="custom" sx={style}>
              Lead Pool
            </Button>
          </Link>
          <Link to={"/leads/addLead"}>
            <Button variant="contained" color="custom" sx={style}>
              Add Leads
            </Button>
          </Link>
        </Box>
      </Box>
    </>
  );
};

export default Header;
