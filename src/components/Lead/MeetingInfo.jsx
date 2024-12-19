import { Box } from "@mui/material";
import React from "react";

const MeetingInfo = () => {
  return (
    <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Box
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            mx: "auto",
          }}
        >
          Comming Soon
        </Box>
      </Box>
    </Box>
  );
};

export default MeetingInfo;
