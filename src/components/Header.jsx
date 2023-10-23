import React from "react";
import { Box } from "@mui/material";
import { Notifications, MiscellaneousServices } from "@mui/icons-material";
import Logo from "./Logo";

const Header = () => {
  return (
    <Box sx={{ background: "#010006", color: "white", p: "1.5rem", mb: 1 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Logo />
          <Box sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>AXP Connect</Box>
        </Box>

        <Box>
          <Notifications sx={{ width: 30, height: 30 }} />
          <MiscellaneousServices sx={{ width: 30, height: 30, ml: 2 }} />
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
