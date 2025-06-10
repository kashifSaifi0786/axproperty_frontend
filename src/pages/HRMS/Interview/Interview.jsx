import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Grid } from "@mui/material";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { HrmsStatusObj, isAdmin } from "../../../utils/menuItems";
import { userTypes } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";
import AttDashboardGraph from "../../../components/HrManagements/AttDashboardGraph";
import { formatDate } from "../../../utils/commonMethods";
import IssueList from "../../../components/HrManagements/Attendance/IssueList";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import ExportModule from "../../../components/HrManagements/Attendance/ExportModul";
import { toast } from "react-toastify";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import AllInterviewList from "../../../components/HrManagements/AllInterviewList";

const Interview = () => {
  const navigate = useNavigate();
  const handleScheduleInterview = () => {
    navigate("/HrManagement/addInterview");
  };
  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          "@media(max-width: 600px)": {
            justifyContent: "center",
          },
        }}
      >
        <Typography
          sx={{
            color: "#222B45",
            fontSize: "1.5rem",
            fontWeight: 600,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <UserLable />
        </Typography>
      </Box>
      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
          >
            Schedule Interview
          </Typography>
          <CustomBottom
            style={{ width: "18%" }}
            onClick={handleScheduleInterview}
          >
            Schedule Interview
          </CustomBottom>
        </Box>
      </CustomBox>
      <AllInterviewList title={"Interviews"} />
    </Box>
  );
};
export default Interview;
