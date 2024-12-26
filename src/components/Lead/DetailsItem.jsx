import { InfoOutlined } from "@mui/icons-material";
import { Box, Grid, Tooltip } from "@mui/material";
import React from "react";

const DetailsItem = ({ title = "", value = "", additional = "" }) => {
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
        {additional && (
          <Tooltip title={additional} placement="right">
            <InfoOutlined />
          </Tooltip>
        )}
      </Grid>
    </>
  );
};

export default DetailsItem;
