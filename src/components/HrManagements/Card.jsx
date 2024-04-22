import React from "react";
import { Box, Typography } from "@mui/material";
import { CustomBox } from "./CustomBox";


export const Card = ({employeeNum, type, style, numstyle}) => {
  return (
    <CustomBox
      style={{ height: "100%", ...style}}
    >
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center"}}>
        <Typography sx={{color: "#463812", fontSize: "2.2rem", fontWeight: "700", fontFamily: "italic", ...numstyle}}>{employeeNum}</Typography>
        <Typography sx={{color: "#463812", fontWeight: "400", fontSize: "1.1rem", fontFamily: "Open Sans"}}>{type}</Typography>
      </Box>
    </CustomBox>
  );
};
