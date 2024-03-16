import React from "react";
import { Box, Typography } from "@mui/material";

export const CommonHeader = ({ title, children, style }) => {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", ...style }}>
      <Typography
        sx={{
          color: "#222B45",
          fontSize: "1.1rem",
          fontWeight: "600",
          borderBottom: "1px solid #FFC857",
          marginBottom: "12px",
          width: "fit-content"
        }}
      >
        {title}
      </Typography>
      {children && children}
    </Box>
  );
};
