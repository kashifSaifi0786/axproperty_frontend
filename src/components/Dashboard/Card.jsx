import { Box } from "@mui/material";
import React from "react";

const Card = ({ title, count }) => {
  return (
    <Box
      sx={{
        p: 1,
        bgcolor: "#FCFAFA",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: 3,
        // boxShadow: "6px 7px 14px 0px #0000001A",
        borderRadius: 2,
        gap: 1,
      }}
    >
      <Box sx={{ fontSize: "2.5rem", fontWeight: 700 }}>{count}</Box>
      <Box sx={{ fontSize: "1.5rem", fontWeight: 600 }}>{title}</Box>
    </Box>
  );
};

export default Card;
