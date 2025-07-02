import React from "react";
import { CustomBox } from "../../CustomBox";
import { Box, Typography } from "@mui/material";
import { CustomBottom } from "../../CustomBottom";
import { Link } from "react-router-dom";

const DepartmentHeader = () => {
  return (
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
          Departments
        </Typography>
        <div>
          <Link to={"/HrManagement/payroll/department/addDepartment"}>
            <CustomBottom
              style={{ px: 4, mr: 2 }}
              //   onClick={handleLeaveApply}
            >
              Add Department
            </CustomBottom>
          </Link>
          <Link to={"/HrManagement/payroll/department/assignUsers"}>
            <CustomBottom
              style={{ px: 4 }}
              //   onClick={handleLeaveApply}
            >
              Assign Users
            </CustomBottom>
          </Link>
        </div>
      </Box>
    </CustomBox>
  );
};

export default DepartmentHeader;
