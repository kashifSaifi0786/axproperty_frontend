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
import { BackBox } from "../../../components/HrManagements/BackBox";
import AllHolidaysList from "../../../components/HrManagements/Holidays/AllHolidaysList";
import UsersAndDepartment from "../../../components/HrManagements/Holidays/UsersAndDepartment";

const Holidays = () => {
  const navigate = useNavigate();
  const [activeList, setActiveList] = useState("all_holidays"); // view_users_deptms | all_holidays ;

  const handleActiveForm = (form) => {
    setActiveList(form);
  };

  const handleBack = () => {
    window.history.back();
  };
  return (
    <Box sx={{ width: "100%", overflowX: "hidden" }}>
      {/* <BackBox onClick={handleBack} /> */}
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
            Public Holiday
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              columnGap: "10px",
            }}
          >
            <CustomBottom
              // style={{ width: "18%" }}
              onClick={() => navigate("/HrManagement/holidays/add")}
            >
              Add
            </CustomBottom>
            <CustomBottom
              // style={{ width: "18%" }}
              onClick={() => navigate("/HrManagement/holidays/assign")}
            >
              Assign
            </CustomBottom>
            <CustomBottom
              // style={{ width: "18%" }}
              onClick={() => {
                activeList === "all_holidays"
                  ? handleActiveForm("view_users_deptms")
                  : handleActiveForm("all_holidays");
              }}
            >
              {activeList === "all_holidays"
                ? " View Users/Departments"
                : "All Holidays"}
            </CustomBottom>
          </Box>
        </Box>
      </CustomBox>
      {activeList === "all_holidays" ? (
        <AllHolidaysList />
      ) : (
        <UsersAndDepartment />
      )}
      <Box sx={{ mt: 2 }}>
        {/* {activeList === "assign" && <AssignHolidayForm />}
        {activeList === "view_users_deptms" && <ViewUserDepartments />} */}
      </Box>
    </Box>
  );
};
export default Holidays;
