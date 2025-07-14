import { Box, Grid } from "@mui/material";
import React from "react";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import { CustomBox } from "../../../../components/HrManagements/CustomBox";
import LeaveItem from "../../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import { useGetDepartmentDetailsByIdQuery } from "../../../../store/services/department";
import { useParams } from "react-router-dom";
import { shiftObj, userTypes } from "../../../../utils/menuItems";
import { formatDate } from "../../../../utils/commonMethods";

const DepartmentDetails = () => {
  const { id } = useParams();
  const { data: details = {} } = useGetDepartmentDetailsByIdQuery(id);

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
          <LeaveItem lable={"Department Name"} value={details?.name || ""} />
          <LeaveItem
            lable={"Department Head"}
            value={
              `${details?.departmentHead?.name} ${
                details?.departmentHead?.lastName
              } (${userTypes[details?.departmentHead?.role]})` || ""
            }
          />
          <LeaveItem
            lable={"Shift"}
            value={
              details?.shift?.type === "normal"
                ? `${shiftObj[details?.shift?.type]} (${
                    details?.shift?.detail?.startTime
                  }-${details?.shift?.detail?.endTime})`
                : `${shiftObj[details?.shift?.type]} (${
                    details?.shift?.startTime
                  }-${details?.shift?.endTime})`
            }
          />
          <LeaveItem
            lable={"Department Head"}
            value={
              `${details?.createdBy?.name} ${details?.createdBy?.lastName} (${
                userTypes[details?.createdBy?.role]
              })` || ""
            }
          />
          <LeaveItem
            lable={"Created At"}
            value={formatDate(details?.createdAt)}
          />
        </Grid>
      </CustomBox>
    </Box>
  );
};

export default DepartmentDetails;
