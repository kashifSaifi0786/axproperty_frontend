import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { Grid } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Card } from "../../../components/HrManagements/Card";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
// import { MoreVert } from "@mui/icons-material";
// import { Menu } from "@mui/material";
import { Link } from "react-router-dom";
// import { MenuItem } from "@mui/material";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { AgentAttendence } from "./AgentAttendence";
import { useSelector } from "react-redux";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { HrmsStatusObj } from "../../../utils/menuItems";
// import { formatDate } from "../../../utils/commonMethods";
import { punchType } from "../../../utils/menuItems";
import { userTypes } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";
import TotalEmp from "../../../components/HrManagements/TotalEmp";
import AttDashboardGraph from "../../../components/HrManagements/AttDashboardGraph";

//columns
const commonColumns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "customId",
    headerName: "Id",
    minWidth: 50,
    flex: 1,
  },
  {
    field: "role",
    headerName: "Role",
    valueGetter: (params) => userTypes[params?.row?.role],
    minWidth: 100,
    flex: 1,
  },
  {
    field: "email",
    headerName: "Email Address",

    minWidth: 150,
    flex: 1,
  },

  {
    field: "mobile",
    headerName: "Mobile No.",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedInType",
    headerName: "Punch Type",
    renderCell: (params) => {
      const punchedInType = [params.row.punchedInType] || "";
      return <Typography>{punchType[punchedInType]}</Typography>;
    },
    minWidth: 150,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    renderCell: (params) => {
      const status = [params.row.status] || "";
      return (
        <Typography color={statusColor[status]}>
          {HrmsStatusObj[status]}
        </Typography>
      );
    },
    minWidth: 50,
    flex: 1,
  },
];

const columns = [
  ...commonColumns,
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 50,
    flex: 1,
  },
];

const issueColumns = [
  ...commonColumns,
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} type={"details"} />,
    sortable: false,
    minWidth: 50,
    flex: 1,
  },
];

const Attendence = () => {
  const { auth } = useSelector((state) => state.auth);
  const [rows, setRows] = useState([]);
  const [issueData, setIssueData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [issueLoading, setIssueLoading] = useState(false);
  //const [dashboardData, setDashboardData] = useState({});
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [issuePaginationModel, setIssuePaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [issueCountState, setIssueCountState] = useState(0);
  const [attSearch, setAttSearch] = useState("");
  const [issueSearch, setIssueSearch] = useState("");
  const [attStartDate, setAttStartDate] = useState(null);
  const [attEndDate, setAttEndDate] = useState(null);
  const [issueStartDate, setIssueStartDate] = useState(null);
  const [issueEndDate, setIssueEndDate] = useState(null);

  const getAttendance = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getAttendance}`, {
        params: {
          page: paginationModel?.page + 1,
          search: attSearch,
          startDate: attStartDate ?? "",
          endDate: attEndDate ?? "",
        },
      });
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getAttendance();
  }, [paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(getAttendance, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [attSearch, attStartDate, attEndDate]);

  const getIssueData = async () => {
    setIssueLoading(true);
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.getAttendance}`,

        {
          params: {
            page: issuePaginationModel?.page + 1,
            issue: true,
            search: issueSearch,
            startDate: issueStartDate ?? "",
            endDate: issueEndDate ?? "",
          },
        }
      );
      setIssueData(data?.data);
      setIssueCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setIssueLoading(false);
  };

  useEffect(() => {
    getIssueData();
  }, [issuePaginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(getIssueData, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [issueSearch, issueStartDate, issueEndDate]);

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  // const getDashboardData = async () => {
  //   try {
  //     const { data } = await API_AXIOS.get(`${Apis.hrmsDashboard}`);
  //     setDashboardData(data?.data || {});
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // useEffect(() => {
  //   getDashboardData();
  // }, []);

  return (
    <Box sx={{ width: "100%" }}>
      {/* {auth?.role === "agent" ? (
        <AgentAttendence />
      ) : ( */}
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
        {/* <Box sx={{ width: "100%", marginTop: "2rem" }}>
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
                        "#FF0000",
                        "#0095FF",
                        "#FFE500",
                      ]}
                      series={[
                        dashboardData?.total || 0,
                        dashboardData?.present || 0,
                        dashboardData?.absent || 0,
                        dashboardData?.leave | 0,
                        dashboardData?.halfDay || 0,
                      ]}
                    />
                  </Box>
                </CustomBox>
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  employeeNum={dashboardData?.total || "0"}
                  type={"Total Employees"}
                  style={{ padding: "61px 18px" }}
                />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  employeeNum={dashboardData?.leave || "0"}
                  type={"Employees on Leave"}
                  style={{ padding: "61px 18px" }}
                />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  employeeNum={dashboardData?.absent || "0"}
                  type={"Employees Absent"}
                  style={{ padding: "61px 18px" }}
                />
              </Grid>
            </Grid>
          </Box> */}
        <AttDashboardGraph />
        {/* attendance */}
        <HrBasicTable
          columns={columns}
          rows={rows}
          title="Attendence"
          getRowId={(row) => row._id}
          rowCountState={rowCountState}
          paginationModel={paginationModel}
          setPaginationModel={setPaginationModel}
          handleSearchChange={(v) =>
            handleSearchChange(v, setAttSearch, setPaginationModel)
          }
          setStartDate={(v) =>
            handleSearchChange(v, setAttStartDate, setPaginationModel)
          }
          setEndDate={(v) =>
            handleSearchChange(v, setAttEndDate, setPaginationModel)
          }
          loading={loading}
        />
        {/* issue */}
        <HrBasicTable
          columns={issueColumns}
          rows={issueData}
          title="Issues"
          getRowId={(row) => row._id}
          rowCountState={issueCountState}
          paginationModel={issuePaginationModel}
          setPaginationModel={setIssuePaginationModel}
          handleSearchChange={(v) =>
            handleSearchChange(v, setIssueData, setIssuePaginationModel)
          }
          setStartDate={(v) =>
            handleSearchChange(v, setIssueStartDate, setIssuePaginationModel)
          }
          setEndDate={(v) =>
            handleSearchChange(v, setIssueEndDate, setIssuePaginationModel)
          }
          loading={issueLoading}
        />
      </React.Fragment>
      {/* )} */}
    </Box>
  );
};
export default Attendence;
const More = (params) => {

  return (
    <>
      <Link
        to={`/HrManagement/${
          params.type === "details" ? "attendenceDetails" : "individualAtt"
        }/${params?.row?.user}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
