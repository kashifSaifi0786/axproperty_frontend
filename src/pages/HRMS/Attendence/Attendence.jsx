import React from "react";
import { Box, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Grid } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Progreessbar } from "../../../components/HrManagements/ProgressBar";
import { Card } from "../../../components/HrManagements/Card";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { MoreVert } from "@mui/icons-material";
import { Menu } from "@mui/material";
import { Link } from "react-router-dom";
import { MenuItem } from "@mui/material";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { AgentAttendence } from "./AgentAttendence";
import { useSelector } from "react-redux";

const columns = [
  {
    field: "employees_name",
    headerName: "Employee Name",
    minWidth: 150,
    flex: 1,
  },
  {
    field: "id",
    headerName: "ID",
    minWidth: 50,
    flex: 1,
  },
  {
    field: "role",
    headerName: "Role",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "email_Address",
    headerName: "Email Address",

    minWidth: 150,
    flex: 1,
  },

  {
    field: "mobile_Number",
    headerName: "Mobile No.",
    minWidth: 150,
    flex: 1,
  },
  {
    field: "punch_Type",
    headerName: "Punch Type",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    minWidth: 50,
    flex: 1,
  },
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 50,
    flex: 1,
  },
];

const rows = [
  {
    employees_name: "employees01",
    id: "00201",
    role: "Manager",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    punch_Type: "Remote",
    status: "Present",
    action: "View",
  },
  {
    employees_name: "employees02",
    id: "0202",
    role: "Manager",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    punch_Type: "Remote",
    status: "Absent",
    action: "View",
  },
  {
    employees_name: "employees03",
    id: "0320",
    role: "Agent",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    punch_Type: "Remote",
    status: "Present",
    action: "View",
  },
  {
    employees_name: "employees02",
    id: "0202",
    role: "Agent",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    punch_Type: "Remote",
    status: "Absent",
    action: "View",
  },
  {
    employees_name: "employees03",
    id: "0320",
    role: "Agent",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    punch_Type: "Remote",
    status: "Present",
    action: "View",
  },
];

export const Attendence = () => {
  const { auth } = useSelector((state) => state.auth);
  return (
    <Box sx={{ width: "100%" }}>
      {auth?.role === "agent" ? (
        <AgentAttendence />
      ) : (
        <React.Fragment>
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
                fontWeight: "600",
                width: "fit-content",
              }}
            >
              Welcome Jason Porter!
            </Typography>
          </Box>
          <Box sx={{ width: "100%", marginTop: "2rem" }}>
            <Grid container rowSpacing={2} columnSpacing={4}>
              <Grid item xs={12} sm={6} md={6}>
                <CustomBox style={{ border: "none" }}>
                  <Box>
                    <CustomGraph
                      graphTitle={"Total Employees"}
                      pieHeight={140}
                      legendPosition={"right"}
                      labels={["ALL", "PRESENT", "ABSENT", "LEAVE", "HALFDAY"]}
                      colors={[
                        "#CDE7FF",
                        "#4ABC04",
                        "#0095FF",
                        "#FF0000",
                        "#FFE500",
                      ]}
                      series={[100, 20, 40, 40, 20]}
                    />
                  </Box>
                </CustomBox>
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  employeeNum={"150"}
                  type={"Total Employees"}
                  style={{ padding: "61px 18px" }}
                />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  employeeNum={"09"}
                  type={"Employees on Leave"}
                  style={{ padding: "61px 18px" }}
                />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  employeeNum={"09"}
                  type={"Employees Absent"}
                  style={{ padding: "61px 18px" }}
                />
              </Grid>
            </Grid>
          </Box>
          <HrBasicTable
            columns={columns}
            rows={rows}
            title="Attendence"
            getRowId={(row) => row.id}
          />
        </React.Fragment>
      )}
    </Box>
  );
};

const More = (params) => {
 
  return (
    <>
      <Link
        to={`/HrManagement/attendenceDetails/${params.row.id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
