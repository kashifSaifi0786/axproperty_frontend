import React from "react";
import { Grid } from "@mui/material";
import DetailsSubTitle from "../../DetailsSubTitle";
import DetailsSubTitleName from "../../DetailsSubTitleName";

const LeaveItem = ({ lable = "", value = "" }) => {
  return (
    <>
      <Grid item xs={5} md={3}>
        <DetailsSubTitle title={lable} />
      </Grid>
      <Grid item xs={7} md={9}>
        <DetailsSubTitleName name={value} />
      </Grid>
    </>
  );
};

export default LeaveItem;
