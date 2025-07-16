import { Box, Grid } from "@mui/material";
import React from "react";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import { CustomBox } from "../../../../components/HrManagements/CustomBox";
import LeaveItem from "../../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import { useGetDepartmentDetailsByIdQuery } from "../../../../store/services/department";
import { useParams } from "react-router-dom";
import { shiftObj, userTypes } from "../../../../utils/menuItems";
import { formatDate } from "../../../../utils/commonMethods";
import { BackBox } from "../../../../components/HrManagements/BackBox";

const DepartmentDetails = () => {
  const { id } = useParams();
  const { data: details = {} } = useGetDepartmentDetailsByIdQuery(id);

  return (
    <Box sx={{ width: "100%" }}>
      <BackBox />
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
            lable={"Off Days"}
            value={
              details?.offDays?.type === "every"
                ? details?.offDays.days.map((day) => (
                    <span key={day}>{day} </span>
                  ))
                : details?.offDays?.customDays?.map((day) => (
                    <span>
                      {day.week} {day.day},{" "}
                    </span>
                  ))
            }
          />
          <LeaveItem
            lable={"Excluded Holiday"}
            value={details?.excludedHolidays?.map((eh) => (
              <span key={eh._id}>{eh.name}, </span>
            ))}
          />
          <LeaveItem
            lable={"Custom Holiday"}
            value={details?.customHolidays?.map((eh) => (
              <span key={eh?.holiday?._id}>
                {eh?.holiday?.name} ({formatDate(eh?.holiday?.startDate)}-
                {formatDate(eh?.holiday?.endDate)}),
              </span>
            ))}
          />

          <LeaveItem
            lable={"Created By"}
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
