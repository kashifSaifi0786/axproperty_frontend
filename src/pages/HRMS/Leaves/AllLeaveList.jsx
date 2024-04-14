import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
// import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Grid } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";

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
// import CustomGraph from "../../../components/HrManagements/CustomGraph";
// import { userTypes } from "../../../utils/menuItems";
import { HrmsStatusObj } from "../../../utils/menuItems";
import LeaveGraph from "../../../components/HrManagements/LeaveGraph";
import AllLeaveList1 from "../../../components/HrManagements/AllLeaveList";

const statusColor = {
  approved: "#4ABC04",
  pending: "#0095FF",
  rejected: "#FF0000",
  forwarded: "#000080",
};

export const columns = [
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
        <Typography color={statusColor[status]}>
          {HrmsStatusObj[status]}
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

 const AllLeaveList = () => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const [leaveData, setLeaveData] = useState([]);
 // const [rows, setRows] = useState([]);
  // const [loading, setLoading] = useState(false);
  // const [paginationModel, setPaginationModel] = useState({
  //   page: 0,
  //   pageSize: 10,
  // });
  //const [rowCountState, setRowCountState] = useState(0);

  // useEffect(() => {
  //   const getUsers = async () => {
  //     setLoading(true);
  //     try {
  //       const { data } = await API_AXIOS.get(
  //         `${Apis.hrmsLeave}?page=${paginationModel?.page + 1}`
  //       );
  //       setRows(data?.data);
  //       setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //     setLoading(false);
  //   };

  //   getUsers();
  // }, [paginationModel?.page]);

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

  const handleLeaveApply = () => {
    navigate("/HrManagement/addLeave");
  };

  return (
    <Box sx={{ width: "100%" }}>
      {auth?.role === "agent" ? (
        <AllAgentLeave />
      ) : (
        <React.Fragment>
          <Box sx={{ display: "flex", "@media(max-width: 600px)":{
            justifyContent: "center"
          }}}>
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
          <Box sx={{ width: "100%", marginTop: "2rem"}}>
            <Grid container rowSpacing={2} columnSpacing={4}>
              <Grid item xs={12} sm={6} md={6}>
                {/* <CustomBox style={{ border: "none" }}>
                  <CustomGraph
                    graphTitle={"Total Leaves"}
                    pieHeight={"100%"}
                    legendPosition={"right"}
                    labels={Object.keys(leaveData)}
                    colors={["#CDE7FF", "#4ABC04", "#FF0000", "#0095FF", "red"]}
                    series={Object.values(leaveData)}
                  />
                </CustomBox> */}
                <LeaveGraph title={"Total Leave"}/>
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  style={{ padding: "62px 18px" }}
                  employeeNum={leaveData?.total || 0}
                  type={"Total Employees"}
                />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  style={{ padding: "62px 18px" }}
                  employeeNum={leaveData?.leave || 0}
                  type={"Employees on Leave"}
                />
              </Grid>
              <Grid item xs={6} sm={3.5} md={2}>
                <Card
                  style={{ padding: "62px 18px" }}
                  employeeNum={leaveData?.absent || 0}
                  type={"Employees Absent"}
                />
              </Grid>
            </Grid>
          </Box>
          <CustomBox
            style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}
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
          {/* <HrBasicTable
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
          /> */}
           <AllLeaveList1 title={"Leave"}/>
        </React.Fragment>
      )}
      
    </Box>
  );
};
export default AllLeaveList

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
