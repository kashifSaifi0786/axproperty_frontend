import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { Card } from "../../../components/HrManagements/Card";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
//import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link } from "react-router-dom";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { AgentDashboard } from "./AgentDashboard";
import { useSelector } from "react-redux";

const columns = [
  {
    field: "employees_name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "manager_name",
    headerName: "Manager Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "applied_Date",
    headerName: "Applied Date",
    minWidth: 100,
    flex: 1,
  },

  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 80,
    flex: 1,
  },
];

const columns1 = [
  {
    field: "employees_name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "manager_name",
    headerName: "Manager Name",
    minWidth: 100,
    flex: 1,
  },

  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 80,
    flex: 1,
  },
];

const columnsLeaveList = [
  {
    field: "employees_name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "manager_name",
    headerName: "Manager Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "applied_date",
    headerName: "Applied Date",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 80,
    flex: 1,
  },
];

const rows = [
  {
    id: 1,
    employees_name: "employees01",
    manager_name: "manager_name",
    applied_Date: "abhishek",
    action: "View",
  },
];
const rows1 = [
  {
    id: 1,
    employees_name: "employees01",
    manager_name: "manager_name",
    action: "View",
  },
];

const rowLeaveList = [
  {
    id: 1,
    employees_name: "employees01",
    manager_name: "manager_name",
    applied_date: "applied_date",
    status: "status",
    action: "View",
  },
  {
    id: 2,
    employees_name: "employees01",
    manager_name: "manager_name",
    applied_date: "applied_date",
    status: "status",
    action: "View",
  },
  {
    id: 3,
    employees_name: "employees01",
    manager_name: "manager_name",
    applied_date: "applied_date",
    status: "status",
    action: "View",
  },
];

export const HrDashboard = () => {
  const { auth } = useSelector((state) => state.auth);

  const data = [
    { value: 5, label: "Present" },
    { value: 10, label: "On Leave" },
    { value: 15, label: "Half Day" },
    { value: 20, label: "Absent" },
  ];

  const color = ["#4ABC04", "#0095FF", "#FF0000", "#FFE500", "#CDE7FF"];

  const data1 = [
    { value: 5, label: "Working Days" },
    { value: 10, label: "Public Hollydays" },
  ];

  const color1 = ["#CDE7FF", "#4ABC04"];

  const data2 = [
    { value: 5, label: "Present" },
    { value: 10, label: "Pending" },
    { value: 15, label: "Rejected" },
  ];

  const color2 = ["#FF0000", "#FFE500", "#CDE7FF"];

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "2rem" }}>
        {auth?.role === "sup_admin" && (
          <React.Fragment>
            <CommonHeader title={"Welcome Jason Porter!"} />
            <Box sx={{ marginTop: "2rem" }}>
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
            <Box sx={{ marginTop: "2rem" }}>
              <Grid container rowSpacing={2} columnSpacing={4}>
                <Grid item xs={12} md={4}>
                  <CustomBox style={{ border: "1px solid #cfcecb" }}>
                    <CustomGraph
                      graphTitle={"Attendance"}
                      legendPosition={"right"}
                      pieHeight={140}
                      labels={[
                        "TOTAL",
                        "PRESENT",
                        "ON LEAVE",
                        "HALF DAY",
                        "ABSENT",
                      ]}
                      colors={[
                        "#CDE7FF",
                        "#FF5733",
                        "#33FF57",
                        "#5733FF",
                        "black",
                      ]}
                      series={[100, 30, 20, 40, 10]}
                    />
                  </CustomBox>
                </Grid>
                <Grid item xs={12} md={4}>
                  <CustomBox style={{ border: "1px solid #cfcecb"}}>
                    <CustomGraph
                      graphTitle={"Working Days"}
                      legendPosition={"right"}
                      labels={["WORKING DAYS", "PUBLIC HOLIDAYS"]}
                      colors={["#CDE7FF", "#4ABC04"]}
                      series={[60, 40]}
                    />
                  </CustomBox>
                </Grid>
                <Grid item xs={12} md={4}>
                  <CustomBox style={{ border: "1px solid #cfcecb"}}>
                    <CustomGraph
                      graphTitle={" Leaves"}
                      pieHeight={140}
                      legendPosition={"right"}
                      labels={["TOTAL", "PRESENT", "PENDING", "REJECTED"]}
                      colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FF0000"]}
                      series={[100, 20, 40, 40]}
                    />
                  </CustomBox>
                </Grid>
              </Grid>
            </Box>
            <Grid container rowSpacing={2} columnSpacing={2} mt={1}>
              <Grid item xs={12} sm={12} md={6.5}>
                <HrBasicTable
                  columns={columns}
                  rows={rows}
                  showDateFilter={false}
                  searchFilter={false}
                  onlyHeader={false}
                  title="Employees On Leave Todays"
                  getRowId={(row) => row.id}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={5.5}>
                <HrBasicTable
                  columns={columns1}
                  rows={rows1}
                  showDateFilter={false}
                  searchFilter={false}
                  onlyHeader={false}
                  title="Employees On Obsent Todays"
                  getRowId={(row) => row.id}
                />
              </Grid>
            </Grid>
            <Grid container rowSpacing={2} columnSpacing={2} mt={1}>
              <Grid item xs={12} sm={12} md={12}>
                <HrBasicTable
                  columns={columnsLeaveList}
                  rows={rowLeaveList}
                  showDateFilter={false}
                  onlyHeader={false}
                  title="Leave List"
                  getRowId={(row) => row.id}
                />
              </Grid>
            </Grid>
          </React.Fragment>
        )}
        {auth?.role === "agent" && <AgentDashboard />}
        {/* <AgentDashboard/> */}
      </Box>
    </>
  );
};

const More = (params) => {
  //console.log("params", params)

  return (
    <>
      <Link
        to={""}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
