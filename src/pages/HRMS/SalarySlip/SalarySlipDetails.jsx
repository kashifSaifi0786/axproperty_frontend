import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import LeaveItem from "../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate } from "../../../utils/commonMethods";

const monthIndices = {
  0: "Jan",
  1: "Feb",
  2: "Mar",
  3: "Apr",
  4: "May",
  5: "Jun",
  6: "Jul",
  7: "Aug",
  8: "Sep",
  9: "Oct",
  10: "Nov",
  11: "Dec",
};

const SalarySlipDetails = () => {
  const { id } = useParams();
  const [salaryDetails, setSalaryDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleBack = () => window.history.back();

  const getData = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getSalarySlips}/${id}`);
      setSalaryDetails(data?.data);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "80vh", // ensures vertical centering
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
        <Typography sx={{ mt: 2, fontSize: 14 }}>
          Loading salary details...
        </Typography>
      </Box>
    );
  }

  if (!salaryDetails)
    return (
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <Typography
          sx={{
            fontSize: 16,
            mb: 0,
            fontWeight: 600,
            color: "#000000",
          }}
        >
          Salary details not found
        </Typography>
      </Box>
    );

  const {
    user,
    team,
    department,
    total,
    status,
    month,
    year,
    deduction,
    salary,
  } = salaryDetails;

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />

      <CustomBox style={{ border: "1px solid #463812", marginBottom: "2rem" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "3rem",
            marginBottom: "2rem",
          }}
        >
          <CommonHeader title={"Salary Slip Details"} />
        </Box>

        <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
          <LeaveItem lable="Employee Name" value={user?.name || "-"} />
          <LeaveItem lable="Emp Code" value={user?.empCode || "-"} />
          <LeaveItem lable="Department" value={department?.name || "-"} />
          <LeaveItem lable="Team" value={team?.name || "-"} />
          <LeaveItem lable="Month" value={`${monthIndices[month]} ${year}`} />
          <LeaveItem lable="Status" value={status} />
          <LeaveItem lable="Base Salary" value={`₹${salary?.base || 0}`} />
          <LeaveItem lable="Total Salary" value={`₹${total || 0}`} />
        </Grid>
      </CustomBox>

      <CustomBox style={{ marginBottom: "2rem", border: "1px solid #463812" }}>
        <CommonHeader title="Deductions" />
        <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
          <LeaveItem
            lable="Full Day Leaves"
            value={`${deduction?.fullDayleaves?.total || 0} days (₹${
              deduction?.fullDayleaves?.deductionAmount || 0
            })`}
          />
          <LeaveItem
            lable="Half Day Leaves"
            value={`${deduction?.halfDayleaves?.total || 0} days (₹${
              deduction?.halfDayleaves?.deductionAmount || 0
            })`}
          />
          <LeaveItem
            lable="Missing Attendance"
            value={`${deduction?.missingAttendance?.total || 0} days (₹${
              deduction?.missingAttendance?.deductionAmount || 0
            })`}
          />
        </Grid>
      </CustomBox>

      {salary?.extraAllowances?.length > 0 && (
        <CustomBox
          style={{ marginBottom: "2rem", border: "1px solid #463812" }}
        >
          <CommonHeader title="Extra Allowances" />
          <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
            {salary.extraAllowances.map((item, idx) => (
              <React.Fragment key={item._id}>
                <LeaveItem
                  lable={`Allowance #${idx + 1}`}
                  value={`${item.group?.name || "N/A"} - ₹${item.amount}`}
                />
                <LeaveItem lable="Date" value={formatDate(item.date)} />
              </React.Fragment>
            ))}
          </Grid>
        </CustomBox>
      )}
    </Box>
  );
};

export default SalarySlipDetails;
