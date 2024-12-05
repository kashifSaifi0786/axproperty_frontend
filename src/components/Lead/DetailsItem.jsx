import { Box, Grid } from "@mui/material";
import React from "react";

const DetailsItem = ({ title = "", value = "" }) => {
  return (
    <>
      <Grid
        item
        xs={4}
        md={2}
        sx={{
          fontWeight: "600",
          "@media(max-width: 600px)": {
            fontSize: "12px",
          },
        }}
      >
        {title}
      </Grid>
      <Grid
        item
        xs={8}
        md={10}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          "@media(max-width: 600px)": {
            fontSize: "12px",
          },
        }}
      >
        : <Box>{value}</Box>
      </Grid>
    </>
  );
};

export default DetailsItem;
