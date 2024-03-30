import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Grid } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Progreessbar } from "../../../components/HrManagements/ProgressBar";
import { Card } from "../../../components/HrManagements/Card";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link } from "react-router-dom";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate } from "../../../utils/commonMethods";
import { useSelector } from "react-redux";
import { AllAgentLeave } from "./AllAgentLeave";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { userTypes } from "../../../utils/menuItems";


const columns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 200,
    flex: 1,
  },

  {
    field: "createdAt",
    headerName: "Applied Date",
    valueGetter: (params) => `${formatDate(params.row.createdAt)}`,
    minWidth: 150,
    flex: 1,
  },
  {
    field: "remarks",
    headerName: "Remarks",
    minWidth: 250,
    flex: 1,
  },

  {
    field: "days",
    headerName: "Leave Days",
    minWidth: 50,
    flex: 1,
  },

  {
    field: "status",
    headerName: "Status",
    minWidth: 50,
    renderCell: (params) => {
      const status = [params.row.status] || "";
      return (
        <Typography
          color={
            status === "new"
              ? "warning"
              : status === "approved"
              ? "success"
              : status === "rejected"
              ? "error"
              : "#64b5f6"
          }
        >
          {[status]}
        </Typography>
      );
    },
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

export const AllLeaveList = () => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const [leaveData, setLeaveData] = useState([])
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsLeave}?page=${paginationModel?.page + 1}`
        );
        setRows(data?.data);
        setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setLoading(false);
    };

    getUsers();
  }, [paginationModel?.page]);

  useEffect(() => {
    const getLeave = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsLeaveDasbordData}`
        );
        setLeaveData(data?.data)
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setLoading(false);
    };
    getLeave();
  }, []);

 


  const handleLeaveApply = () => {
    navigate("/HrManagement/addLeave");
  };

 

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      {auth?.role === "agent" ? (
          <AllAgentLeave/>
      ):  <React.Fragment>
          <CommonHeader
            title={"Welcome Jason Porter!"}
            style={{ padding: 2 }}
          />
          <Box sx={{ width: "100%", marginTop: "1rem", p: 2 }}>
            <Grid container rowSpacing={2} columnSpacing={4}>
              <Grid item xs={12} sm={6} md={6}>
                <CustomBox style={{ border: "none" }}>
                  <CustomGraph
                    graphTitle={"Total Leaves"}
                    pieHeight={140}
                    pieWidth={"100%"}
                    legendPosition={"right"}
                     labels={Object.keys(leaveData)}
                    colors={[
                      "#CDE7FF",
                      "#4ABC04",
                      "#FF0000",
                      "#0095FF",
                      "red"
                     
                    ]}
                    series={Object.values(leaveData)}
                  />
                  {/* <Box>
                  <Typography>Total Employees</Typography>
                  <Progreessbar />
                </Box> */}
                </CustomBox>
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card employeeNum={"150"} type={"Total Employees"} />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
              {console.log(leaveData.employeesOnLeave)}
                <Card employeeNum={leaveData?.employeesOnLeave || 0} type={"Employees on Leave"} />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card employeeNum={"09"} type={"Employees Absent"} />
              </Grid>
            </Grid>
          </Box>
          <CustomBox
            style={{ border: "0.5px solid #cfcecb", marginTop: "1rem" }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography
                sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
              >
                Apply For Leave
              </Typography>
              <CustomBottom style={{ width: "18%" }} onClick={handleLeaveApply}>
                Apply Leave
              </CustomBottom>
            </Box>
          </CustomBox>
          <HrBasicTable
            style={{ marginTop: "2rem !important" }}
            columns={columns}
            rows={rows}
            showDateFilter={false}
            title="Leave"
            getRowId={(row) => row._id}
            rowCountState={rowCountState}
            paginationModel={paginationModel}
            setPaginationModel={setPaginationModel}
            loading={loading}
          />
        </React.Fragment>}
      {/* {auth?.role === "agent" && <AllAgentLeave />} */}
    </Box>
  );
};

const More = (params) => {
  return (
    <>
      <Link
        to={`/HrManagement/leaveDetails/${params.row._id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
