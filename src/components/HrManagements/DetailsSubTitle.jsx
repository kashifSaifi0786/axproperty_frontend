import React from "react";
import { Typography } from "@mui/material";

const DetailsSubTitle = ({ title, sx }) => {
  return (
    <Typography
      sx={{
        color: "#000000",
        fontSize: "17px",
        fontWeight: "400",
        font: "inter",
        "@media(max-width:600px)": {
          fontSize: "15px",
        },
        ...sx,
      }}
    >
      {title}
    </Typography>
  );
};

export default DetailsSubTitle;
