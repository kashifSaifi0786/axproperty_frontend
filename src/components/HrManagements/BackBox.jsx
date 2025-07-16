import React, { useCallback } from "react";
import { Box, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

export const BackBox = ({ onClick }) => {
  const navigate = useNavigate();

  const handleClick = useCallback(() => {
    if (onClick) {
      onClick();
    } else {
      navigate(-1);
    }
  }, [navigate, onClick]);

  return (
    <Box sx={{ marginBottom: "2rem" }}>
      <Box
        onClick={handleClick}
        sx={{
          display: "flex",
          borderBottom: "1px solid black",
          contain: "fit-content",
          width: "7%",
          "@media(max-width: 600px)": {
            width: "20%",
          },
          cursor: "pointer",
        }}
      >
        <ArrowBackIcon sx={{ color: "#463812" }} />
        <Typography
          sx={{ color: "#463812", fontSize: "15px", fontWeight: "800" }}
        >
          Back
        </Typography>
      </Box>
    </Box>
  );
};
