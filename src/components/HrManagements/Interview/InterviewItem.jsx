import React from "react";
import { Grid } from "@mui/material";
import DetailsSubTitle from "../../DetailsSubTitle";
import DetailsSubTitleName from "../../DetailsSubTitleName";

const InterviewItem = ({ lable = "", value = "" }) => {
  return (
    <>
      <Grid item xs={5} md={4}>
        <DetailsSubTitle title={lable} />
      </Grid>
      <Grid item xs={7} md={8}>
        <DetailsSubTitleName name={value} />
      </Grid>
    </>
  );
};

export default InterviewItem;
