import { Box, Button } from "@mui/material";
import React, {useState} from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";


const Header = () => {
  
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      <Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" } }}>
        Meetings
        <Breadcrumbs />
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        
        <Link to={"/meetings/addMeeting"}>
          <Button variant="contained" color="custom">
            Add Meetings
          </Button>
        </Link>
      </Box>
      
    </Box>
  );
};

export default Header;
