import React from "react";
import { Box, Button } from "@mui/material";
import { Dashboard } from "@mui/icons-material";

const Navbar = () => {
  return (
    <Box sx={{ p: "1.5rem", mb: 1 }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box>
          <Box sx={{ display: "flex", alignItems: "end", gap: 1 }}>
            <Box sx={{ fontWeight: "bold", fontSize: "2.1rem" }}>
              Suraj Kumar
            </Box>
            <Box sx={{ color: "#BFBFBF", fontSize: 20 }}>Senior manager</Box>
          </Box>
          <Box sx={{ fontSize: 18 }}>surajkumar@gmail.com</Box>
        </Box>

        <Box
          sx={{
            ml: "auto",
            display: "flex",
            alignItems: "center",
            gap: "3rem",
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", fontWeight: "bold" }}
          >
            <Dashboard />
            <Box>Dashboard</Box>
          </Box>
          <Box
            sx={{ display: "flex", alignItems: "center", fontWeight: "bold" }}
          >
            <Dashboard />
            <Box>Leads</Box>
          </Box>
          <Box
            sx={{ display: "flex", alignItems: "center", fontWeight: "bold" }}
          >
            <Dashboard />
            <Box>Meetings</Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
            }}
          >
            <Dashboard />
            <Box>Bookings</Box>
          </Box>
          <Button variant="contained" color="custom">
            User
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
