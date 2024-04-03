import React, { useState, useEffect } from "react";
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
import { formatDate } from "../../../utils/commonMethods";
import { HrmsStatusObj } from "../../../utils/menuItems";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { columns } from "../../HRMS/Leaves/AllLeaveList";

const statusColor = {
  approved: "#4ABC04",
  pending: "#0095FF",
  rejected: "#FF0000",
  forwarded: "#000080",
};

const columnsOnLeave = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 150,
    flex: 1,
  },

  {
    field: "createdAt",
    headerName: "Applied Date",
    valueGetter: (params) => `${formatDate(params.row.createdAt)}`,
    minWidth: 150,
    flex: 1,
  },
  // {
  //   field: "remarks",
  //   headerName: "Remarks",
  //   minWidth: 250,
  //   flex: 1,
  // },

  {
    field: "days",
    headerName: "Leave Days",
    minWidth: 50,
    flex: 1,
  },

  // {
  //   field: "status",
  //   headerName: "Status",
  //   minWidth: 50,
  //   renderCell: (params) => {
  //     const status = [params.row.status] || "";
  //     return (
  //       <Typography color={statusColor[status]}>
  //         {HrmsStatusObj[status]}
  //       </Typography>
  //     );
  //   },
  //   flex: 1,
  // },
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 50,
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
  const [rows, setRows] = useState([]);
  const [leaves, setLeave] = useState([]);
  const [loading, setLoading] = useState(false);
  const [leaveData, setLeaveData] = useState([]);
  // const [paginationModel, setPaginationModel] = useState({
  //   page: 0,
  //   pageSize: 10,
  // });
  const [rowCountState, setRowCountState] = useState(0);

  useEffect(() => {
    const getLeaves = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsLeave}?page=1&search=approved&today=${true}`
        );
        setRows(data?.data);
        setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setLoading(false);
    };
    const getAllLeaves = async () => {
      // setLoading(true);
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsLeave}?page=1`);
        setLeave(data?.data);
        // setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      // setLoading(false);
    };

    getAllLeaves();
    getLeaves();
  }, []);

  useEffect(() => {
    const getLeave = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsLeaveDasbordData}`);
        setLeaveData(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getLeave();
  }, []);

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
      <Box sx={{ width: "100%" }}>
        {auth?.role === "agent" ? (
          <AgentDashboard />
        ) : (
          <React.Fragment>
            <Box
              sx={{
                display: "flex",
                "@media(max-width: 600px)": {
                  justifyContent: "center"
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

            <Box sx={{ marginTop: "2rem" }}>
              <Grid container rowSpacing={2} columnSpacing={2}>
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
              <Grid container rowSpacing={2} columnSpacing={2}>
                <Grid item xs={12} md={4}>
                  <Box
                    sx={{
                      boxShadow: "3px 4px 10px 0px #00000012",
                      border: "0.5px solid #d8d6d2",
                      borderRadius: "10px",
                      backgroundColor: "#FFFFFF",
                      padding: "10px 10px",
                    }}
                  >
                    <CustomGraph
                      graphTitle={"Attendance"}
                      pieHeight={"100%"}
                      legendPosition={"right"}
                      labels={[
                        "TOTAL",
                        "PRESENT",
                        "ON LEAVE",
                        "HALF DAY",
                        "ABSENT",
                      ]}
                      colors={[
                        "#CDE7FF",
                        "#4ABC04",
                        "#0095FF",
                        "#FFE500",
                        "#FF0000",
                      ]}
                      series={[100, 30, 20, 40, 10]}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box
                    sx={{
                      boxShadow: "3px 4px 10px 0px #00000012",
                      border: "0.5px solid #d8d6d2",
                      borderRadius: "10px",
                      backgroundColor: "#FFFFFF",
                      padding: "10px 10px",
                    }}
                  >
                    <CustomGraph
                      graphTitle={"Working Days"}
                      pieHeight={"100%"}
                      legendPosition={"right"}
                      labels={["WORKING DAYS", "PUBLIC HOLIDAYS"]}
                      colors={["#CDE7FF", "#4ABC04"]}
                      series={[60, 40]}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12}  md={4}>
                  <Box
                    sx={{
                      boxShadow: "3px 4px 10px 0px #00000012",
                      border: "0.5px solid #d8d6d2",
                      borderRadius: "10px",
                      backgroundColor: "#FFFFFF",
                      padding: "10px 10px",
                    }}
                  >
                    <CustomGraph
                      graphTitle={"Leaves"}
                      pieHeight={"100%"}
                      legendPosition={"right"}
                      labels={Object.keys(leaveData)}
                      colors={[
                        "#CDE7FF",
                        "#4ABC04",
                        "#FF0000",
                        "#FFE500",
                        "blue",
                      ]}
                      series={Object.values(leaveData)}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Box>
            <Grid container rowSpacing={2} columnSpacing={2}>
              <Grid item xs={12} sm={12} md={6.5}>
                <HrBasicTable
                  columns={columnsOnLeave}
                  rows={rows}
                  showDateFilter={false}
                  searchFilter={false}
                  onlyHeader={false}
                  title="Employees On Leave Todays"
                  getRowId={(row) => row._id}
                  rowCountState={rowCountState}
                  hideFooterPagination
                  footer={() => moreFooter("/HrManagement/leaves")}
                  paginationModel={{
                    page: 0,
                    pageSize: 10,
                  }}
                  // setPaginationModel={setPaginationModel}
                  loading={loading}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={5.5}>
                <HrBasicTable
                  columns={columns1}
                  rows={rows1}
                  showDateFilter={false}
                  searchFilter={false}
                  onlyHeader={false}
                  title="Employees On Absent Todays"
                  getRowId={(row) => row.id}
                />
              </Grid>
            </Grid>
            <Grid container rowSpacing={2} columnSpacing={2}>
              <Grid item xs={12} sm={12} md={12}>
                <HrBasicTable
                  columns={columns}
                  rows={leaves}
                  showDateFilter={false}
                  onlyHeader={false}
                  title="Leave List"
                  getRowId={(row) => row._id}
                  rowCountState={rowCountState}
                  footer={() => moreFooter("/HrManagement/leaves")}
                  paginationModel={{
                    page: 0,
                    pageSize: 10,
                  }}
                  loading={loading}
                />
              </Grid>
            </Grid>
          </React.Fragment>
        )}
      </Box>
    </>
  );
};

const More = (params) => {
  return (
    <Link
      to={`/HrManagement/leaveDetails/${params.row._id}`}
      style={{ textDecoration: "none", color: "#FFC857" }}
    >
      View
    </Link>
  );
};

const moreFooter = (link) => {
  return (
    <Link
      style={{
        textDecoration: "none",
        background: "#FFC857",
        color: "#fff",
        padding: "3px 10px",
        marginLeft: "auto",
        borderRadius: 5,
      }}
      to={link}
    >
      More
    </Link>
  );
};
