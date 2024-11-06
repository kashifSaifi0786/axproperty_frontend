import { Box } from "@mui/material";
import React from "react";
import Logo from "../../components/Logo";

const Header = () => {
  return (
    <Box sx={{ background: "#010006", color: "white", p: "1.5rem" }}>
      <Box
        sx={{
          //   display: { xs: "none", md: "flex" },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            cursor: "pointer",
          }}
        >
          {" "}
          <Logo />{" "}
          <Box sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>AX-Property</Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
