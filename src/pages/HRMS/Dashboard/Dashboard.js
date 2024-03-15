import React from "react";
import { Box, Grid } from "@mui/material";
import { Card } from "../../../components/HrManagements/Card";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";

export const HrDashboard = () => {
  return (
    <>
      <Box sx={{ width: "100%", marginTop: "2rem" }}>
        <CommonHeader title={"Welcome Jason Porter!"} />
        <Box sx={{ width: "100%", marginTop: "2rem" }}>
          <Grid container rowSpacing={2} columnSpacing={4}>
            <Grid item xs={6} sm={3} md={2.4}>
              <Card employeeNum={"44"} type={"Present Employee"} />
            </Grid>
            <Grid item xs={6} sm={3} md={2.4}>
              <Card employeeNum={"03"} type={"Employees on Leave"} />
            </Grid>
            <Grid item xs={6} sm={3} md={2.4}>
              <Card employeeNum={"03"} type={"Employees Absent"} />
            </Grid>
            <Grid item xs={6} sm={3} md={2.4}>
              <Card employeeNum={"03"} type={"Remote Checked-in"} />
            </Grid>
            <Grid item xs={6} sm={3} md={2.4}>
              <Card employeeNum={"09"} type={"Leave Application"} />
            </Grid>
          </Grid>
        </Box>

        
      </Box>
    </>
  );
};
