import { Box, Grid } from "@mui/material";
import React from "react";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import { CustomBox } from "../../../../components/HrManagements/CustomBox";
import LeaveItem from "../../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";

const DepartmentDetails = () => {
  const referralList = {};
  return (
    <Box sx={{ width: "100%" }}>
      <DepartmentHeader />

      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
        <Box
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            width: "fit-content",
          }}
          borderBottom={"1px solid #FFC857"}
        >
          Department Details
        </Box>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <LeaveItem
            lable={"Name"}
            value={referralList?.data?.clientName || ""}
          />
          <LeaveItem
            lable={"Mobile Number"}
            value={referralList?.data?.mobile || ""}
          />
          <LeaveItem
            lable={"Email Address"}
            value={referralList?.data?.email || ""}
          />
          <LeaveItem
            lable={"Passport Number"}
            value={referralList?.data?.passportNumber || ""}
          />
        </Grid>
      </CustomBox>
    </Box>
  );
};

export default DepartmentDetails;
