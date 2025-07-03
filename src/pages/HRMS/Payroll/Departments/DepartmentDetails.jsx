import { Box, Grid } from "@mui/material";
import React from "react";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import { CustomBox } from "../../../../components/HrManagements/CustomBox";
import LeaveItem from "../../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import { BackBox } from "../../../../components/HrManagements/BackBox";
import { useGetDepartmentDetailsByIdQuery } from "../../../../store/services/department";
import { useParams } from "react-router-dom";

const DepartmentDetails = () => {
  const { id } = useParams();

  const { data } = useGetDepartmentDetailsByIdQuery(id);
  let details = data?.data || {};
  console.log(data);
  return (
    <Box sx={{ width: "100%" }}>
      <BackBox />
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
          <LeaveItem lable={"Department Name"} value={details?.name || ""} />
          <LeaveItem lable={"Department Head"} value={details?.mobile || ""} />
          <LeaveItem lable={"Email Address"} value={details?.email || ""} />
          <LeaveItem
            lable={"Passport Number"}
            value={details?.passportNumber || ""}
          />
        </Grid>
      </CustomBox>
    </Box>
  );
};

export default DepartmentDetails;
