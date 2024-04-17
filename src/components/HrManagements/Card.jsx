import React from "react";
import { Box, Typography } from "@mui/material";
import { CustomBox } from "./CustomBox";

export const Card = ({employeeNum, type, style, numstyle}) => {
  return (
    <CustomBox
      style={{...style}}
    >
      <Box sx={{ textAlign: "center" }}>
        <Typography sx={{color: "#463812", fontSize: "2.2rem", fontWeight: "700", fontFamily: "italic", ...numstyle}}>{employeeNum}</Typography>
        <Typography sx={{color: "#463812", fontWeight: "400", fontSize: "15px", fontFamily: "Open Sans"}}>{type}</Typography>
      </Box>
    </CustomBox>
  );
};
