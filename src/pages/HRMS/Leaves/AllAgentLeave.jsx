import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Card } from "../../../components/HrManagements/Card";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { useNavigate } from "react-router-dom";
// import { API_AXIOS } from "../../../http/interceptor";
// import Apis from "../../../utils/apis";
import AllLeaveList from "../../../components/HrManagements/AllLeaveList";
import LeaveGraph from "../../../components/HrManagements/LeaveGraph";
import AttendanceGraph from "../../../components/HrManagements/AttendanceGraph";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import { useGetCreditLeavesQuery } from "../../../store/services/creditLeavesData";
import dayjs from "dayjs";

// const columns = [
//   {
//     field: "app_id",
//     headerName: "App ID",
//     minWidth: 100,
//     flex: 1,
//   },
//   {
//     field: "applied_date",
//     headerName: "Applied Date",
//     minWidth: 100,
//     flex: 1,
//   },
//   {
//     field: "submited_to",
//     headerName: "Submited To",
//     minWidth: 100,
//     flex: 1,
//   },
//   {
//     field: "remark",
//     headerName: "Remarks",
//     minWidth: 100,
//     flex: 1,
//   },
//   {
//     field: "status",
//     headerName: "Status",
//     renderCell: (params) => {
//       const status = params.row.status || "";
//       return (
//         <Typography
//           color={
//             status === "Approved"
//               ? "#4ABC04"
//               : status === "Rejected"
//               ? "#FF0000"
//               : "#64b5f6"
//           }
//         >
//           {status}
//         </Typography>
//       );
//     },
//     minWidth: 100,
//     flex: 1,
//   },

//   {
//     field: "action",
//     headerName: "Action",
//     renderCell: (params) => <More {...params} />,
//     sortable: false,
//     minWidth: 80,
//     flex: 1,
//   },
// ];

// const rows = [
//   {
//     id: 1,
//     app_id: "002",
//     applied_date: "10/10/10",
//     submited_to: "manager01",
//     remark: "Remarks",
//     status: "Approved",
//     action: "View",
//   },
//   {
//     id: 2,
//     app_id: "003",
//     applied_date: "10/10/10",
//     submited_to: "manager01",
//     remark: "Remarks",
//     status: "Rejected",
//     action: "View",
//   },
//   {
//     id: 3,
//     app_id: "004",
//     applied_date: "10/10/10",
//     submited_to: "manager01",
//     remark: "Remarks",
//     status: "Rejected",
//     action: "View",
//   },
// ];

export const AllAgentLeave = () => {
  const navigate = useNavigate();
  // const [rows, setRows] = useState([]);
  // const [loading, setLoading] = useState(false);
  // const [paginationModel, setPaginationModel] = useState({
  //   page: 0,
  //   pageSize: 10,
  // });
  // const [rowCountState, setRowCountState] = useState(0);
  const { data } = useGetCreditLeavesQuery();
  const today = dayjs().get("date");

  const handleLeaveApply = () => {
    navigate("/HrManagement/addLeave");
  };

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

  return (
    <Box>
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
      <Box sx={{ marginTop: "2rem" }}>
        <Grid container rowSpacing={2} columnSpacing={2}>
          <Grid item xs={12} md={4.5}>
            <LeaveGraph title={"Total Leave"} />
          </Grid>
          <Grid item xs={12} sm={12} md={3}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                height: "100%",
                "@media(max-width: 900px)": {
                  flexDirection: "row",
                  gap: 1,
                  display: "felx",
                  justifyContent: "space-between",
                  "@media(max-width: 600px)": {
                    gap: 1,
                    flexDirection: "row",
                    justifyContent: "space-between",
                  },
                },
              }}
            >
              <Card
                style={{
                  padding: "1px",
                  "@media(max-width: 900px)": {
                    padding: "10px 85px",
                    "@media(max-width: 600px)": {
                    padding: "10px 15px",
                  },
                  },
                }}
                numstyle={{ fontSize: "1.7rem" }}
                employeeNum={data?.totalLeaves || "0"}
                type={"Total Leaves"}
              />
              <Card
                employeeNum={data?.usedLeaves || "0"}
                numstyle={{ fontSize: "1.7rem" }}
                type={"Used Leave"}
                style={{
                  padding: "1px",
                  "@media(max-width: 900px)": {
                    padding: "10px 85px",
                    "@media(max-width: 600px)": {
                    padding: "10px 15px",
                  },
                  },
                }}
              />
              <Card
                numstyle={{ fontSize: "1.7rem" }}
                employeeNum={data?.unusedLeaves || "0"}
                type={"Unused Leave"}
                style={{
                  padding: "1px",
                  "@media(max-width: 900px)": {
                    padding: "10px 85px",
                    "@media(max-width: 600px)": {
                    padding: "10px 15px",
                  },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={12} md={4.5}>
            <AttendanceGraph />
          </Grid>
        </Grid>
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
            Apply For Leave
          </Typography>
          {today < 25 && (
            <CustomBottom style={{ width: "18%" }} onClick={handleLeaveApply}>
              Apply Leave
            </CustomBottom>
          )}
        </Box>
      </CustomBox>
      <Grid container rowSpacing={2} columnSpacing={2} mt={1}>
        <Grid item xs={12} sm={12} md={12}>
          <AllLeaveList title={"Leave"} />
        </Grid>
      </Grid>
    </Box>
  );
};
