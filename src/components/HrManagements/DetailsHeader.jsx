import React from "react";
import { Typography } from "@mui/material";




const DetailsHeader  = ({ heading }) => {
  return (
    <Typography
      sx={{
        color: "#D89E27",
        fontSize: "15px",
        fontWeight: "700",
      }}
    >
      {heading}
    </Typography>
  );
};

export default DetailsHeader;
