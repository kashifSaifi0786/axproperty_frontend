import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { Grid } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Card } from "../../../components/HrManagements/Card";
import { Link } from "react-router-dom";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { checkPermission, formatDate } from "../../../utils/commonMethods";
import { useSelector } from "react-redux";
import { AllAgentLeave } from "./AllAgentLeave";
import { HrmsStatusObj, LeaveTypeObj } from "../../../utils/menuItems";
import LeaveGraph from "../../../components/HrManagements/LeaveGraph";
import AllLeaveList1 from "../../../components/HrManagements/AllLeaveList";
import { statusColor } from "../../../utils/menuItems";
import dayjs from "dayjs";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import { useUserPermission } from "../../../hooks/user";

export const columns = [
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
    minWidth: 100,
    flex: 1,
  },
  {
    field: "remarks",
    headerName: "Remarks",
    minWidth: 150,
    flex: 1,
  },

  {
    field: "payType",
    headerName: "Pay Type",
    valueGetter: (params) => LeaveTypeObj[params.row.payType],
    minWidth: 100,
    flex: 1,
  },
  {
    field: "days",
    headerName: "Leave Days",
    minWidth: 100,
    flex: 1,
  },

  {
    field: "status",
    headerName: "Status",
    minWidth: 100,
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
  const today = dayjs().get("date");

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
              <UserLable />
            </Typography>
          </Box>
          <Box sx={{ width: "100%", marginTop: "2rem" }}>
            <Grid container rowSpacing={2} columnSpacing={2}>
              <Grid item xs={12} sm={12} md={6}>
                <LeaveGraph title={"Total Leave"} />
              </Grid>
              <Grid item xs={4} sm={4} md={2}>
                <Card
                  style={{
                    padding: "55px 24px",
                    "@media(max-width: 600px)": {
                      padding: "10px 4px",
                    },
                  }}
                  employeeNum={leaveData?.total || 0}
                  type={"Total Employees"}
                />
              </Grid>
              <Grid item xs={4} sm={4} md={2}>
                <Card
                  style={{
                    padding: "55px 24px",
                    "@media(max-width: 600px)": {
                      padding: "10px 4px",
                    },
                  }}
                  employeeNum={leaveData?.leave || 0}
                  type={"Employees on Leave"}
                />
              </Grid>
              <Grid item xs={4} sm={4} md={2}>
                <Card
                  style={{
                    padding: "55px 24px",
                    "@media(max-width: 600px)": {
                      padding: "10px 4px",
                    },
                  }}
                  employeeNum={leaveData?.absent || 0}
                  type={"Employees Absent"}
                />
              </Grid>
            </Grid>
          </Box>
          <CustomBox
            style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}
          >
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
                Apply For Leave
              </Typography>
              {today < 25 && (
                <CustomBottom
                  style={{ width: "18%" }}
                  onClick={handleLeaveApply}
                >
                  Apply Leave
                </CustomBottom>
              )}
            </Box>
          </CustomBox>
          <AllLeaveList1 title={"Leave"} />
        </React.Fragment>
      )}
    </Box>
  );
};
export default AllLeaveList;

const More = (params) => {
  const { user } = params.row;
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  return (
    checkPermission(perm, "Recruitment", "scheduleInterview", auth?.role) ||
    (auth._id === user && (
      <>
        <Link
          to={`/HrManagement/leaveDetails/${params.row._id}`}
          style={{ textDecoration: "none", color: "#FFC857" }}
        >
          View
        </Link>
      </>
    ))
  );
};
