import React from "react";
import { Box, Typography } from "@mui/material";
import { CustomBox } from "./CustomBox";

export const Card = ({employeeNum, type, style}) => {
  return (
    <CustomBox
      style={{...style}}
    >
      <Box sx={{ textAlign: "center" }}>
        <Typography sx={{color: "#463812", fontSize: "2rem", fontWeight: "700", fontFamily: "italic"}}>{employeeNum}</Typography>
        <Typography sx={{color: "#463812", fontWeight: "600", fontSize: "13px"}}>{type}</Typography>
      </Box>
    </CustomBox>
  );
};
