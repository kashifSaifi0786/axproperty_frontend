import React from "react";
import { Box, Button } from "@mui/material";
// import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";

const Header = ({ handleOpen }) => {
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
        Developers
        {/* <Breadcrumbs /> */}
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {/* <CloseAdvance /> */}
        <Button onClick={handleOpen} variant="contained" color="custom">
          Add Developers
        </Button>
      </Box>
    </Box>
  );
};

export default Header;
