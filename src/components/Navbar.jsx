import React from "react";
import { Box } from "@mui/material";
import { Dashboard, Group, Person, SupportAgent } from "@mui/icons-material";
import { Link } from "react-router-dom";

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
            gap: "2rem",
          }}
        >
          <Link to={"/"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
                gap: 1,
                p: 1,
                borderRadius: 2,
              }}
            >
              <Dashboard />
              <Box>Dashboard</Box>
            </Box>
          </Link>
          <Link to={"/"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
                gap: 1,
                p: 1,
                borderRadius: 2,
              }}
            >
              <Person />
              <Box>Leads</Box>
            </Box>
          </Link>

          <Link to={"/"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
                gap: 1,
                p: 1,
                borderRadius: 2,
              }}
            >
              <Group />
              <Box>Meetings</Box>
            </Box>
          </Link>

          <Link to={"/"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
                gap: 1,
                p: 1,
                borderRadius: 2,
              }}
            >
              <Dashboard />
              <Box>Bookings</Box>
            </Box>
          </Link>
          {/* <Box
            sx={{
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
              gap: 1,
            }}
          >
            <SupportAgent />
            <Box>Users</Box>
          </Box> */}
          <Link to={"/users"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
                gap: 1,
                p: 1,
                borderRadius: 2,
                bgcolor: "custom.main",
              }}
            >
              <SupportAgent />
              <Box>Users</Box>
            </Box>
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
