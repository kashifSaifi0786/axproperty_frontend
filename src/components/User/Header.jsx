import { Box, Button } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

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
      <Box sx={{ fontWeight: 900, fontSize: "2rem" }}>Users</Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Link to={"/users/addUser"}>
          <Button variant="contained" color="custom">
            Add User
          </Button>
        </Link>
        <Link to={"/users/addTeam"}>
          <Button variant="contained" color="custom">
            Add Team
          </Button>
        </Link>
        <Link to={"/users/teams"}>
          <Button variant="contained" color="custom">
            View Teams
          </Button>
        </Link>
        {/* <Link to={"/users"}>
          <Button variant="contained" color="custom">
            View User
          </Button>
        </Link> */}
      </Box>
    </Box>
  );
};

export default Header;
