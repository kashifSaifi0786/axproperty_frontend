import React, { useState } from "react";
import { Box, Grid } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
// import CustomGraph from "../../../components/HrManagements/CustomGraph";
// import { CustomBox } from "../../../components/HrManagements/CustomBox";
//import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
// import { Link } from "react-router-dom";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
// import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { Card } from "../../../components/HrManagements/Card";
// import CheckBox from "../../../components/HrManagements/CustomCheckBox";
// import { API_AXIOS } from "../../../http/interceptor";
// import Apis from "../../../utils/apis";
import RemotePunch from "../../../components/HrManagements/RemotePunch";
// import { columns } from "../../HRMS/Leaves/AllLeaveList";
// import { formatDate } from "../../../utils/commonMethods";
import AttendanceGraph from "../../../components/HrManagements/AttendanceGraph";
// import AllLeaveList1 from "../../../components/HrManagements/AllLeaveList";
// import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import DashbordLeaveList from "../../../components/HrManagements/DashbordLeaveList";
import LeaveGraph from "../../../components/HrManagements/LeaveGraph";
import { useSelector } from "react-redux";
import { useGetCreditLeavesQuery } from "../../../store/services/creditLeavesData";

// const columnsOnLeave = [
//   {
//     field: "name",
//     headerName: "Employee Name",
//     minWidth: 150,
//     flex: 1,
//   },

//   {
//     field: "createdAt",
//     headerName: "Applied Date",
//     valueGetter: (params) => `${formatDate(params.row.createdAt)}`,
//     minWidth: 150,
//     flex: 1,
//   },
//   // {
//   //   field: "remarks",
//   //   headerName: "Remarks",
//   //   minWidth: 250,
//   //   flex: 1,
//   // },

//   {
//     field: "days",
//     headerName: "Leave Days",
//     minWidth: 50,
//     flex: 1,
//   },

//   // {
//   //   field: "status",
//   //   headerName: "Status",
//   //   minWidth: 50,
//   //   renderCell: (params) => {
//   //     const status = [params.row.status] || "";
//   //     return (
//   //       <Typography color={statusColor[status]}>
//   //         {HrmsStatusObj[status]}
//   //       </Typography>
//   //     );
//   //   },
//   //   flex: 1,
//   // },
//   {
//     field: "action",
//     headerName: "Action",
//     renderCell: (params) => <More {...params} />,
//     sortable: false,
//     minWidth: 50,
//     flex: 1,
//   },
// ];

export const AgentDashboard = () => {
  const { auth } = useSelector((state) => state.auth);
  const [openCheck, setOpenCheck] = useState({
    openCheck_in: false,
    openCheck_out: false,
  });

  const { data } = useGetCreditLeavesQuery();
  // const [selectedOption, setSelectedOption] = useState("Meeting");
  // const [developer, setDeveloper] = useState([]);
  // const [leaves, setLeave] = useState([]);
  // const [todayMeeting, setTodayMeeting] = useState([]);
  // const [leaveData, setLeaveData] = useState([]);
  // const [rowCountState, setRowCountState] = useState(0);

  // const [formData, setFormData] = useState({
  //   meeting: "",
  //   developer: "",
  // });

  // const handleCheckboxChange = useCallback((option) => {
  //   setSelectedOption(option);
  // }, []);

  const handleCheck = (type) => {
    setOpenCheck((prevState) => ({
      ...prevState,
      [type]: !prevState[type],
    }));
  };

  // useEffect(() => {
  //   const getDeveloper = async () => {
  //     try {
  //       const { data } = await API_AXIOS.get(`${Apis.getDeveloperOptions}`);
  //       setDeveloper(data?.options);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };
  //   const getTodayMeeting = async () => {
  //     try {
  //       const { data } = await API_AXIOS.get(`${Apis.todaysMeetings}`);
  //       setTodayMeeting(data?.options);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };
  //   getDeveloper();
  //   getTodayMeeting();
  // }, []);

  // const handleFormChange = (e) => {
  //   setFormData((state) => ({ ...state, [e.target.name]: e.target.value }));
  // };

  return (
    <Box>
      <CommonHeader
        title={`Welcome ${auth?.name} ${auth?.lastName || ""}`}
        style={{
          borderBottom: "none",

          "@media(max-width: 600px)": {
            fontSize: "12px",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 2,
            "@media(max-widht: 600px)": {
              gap: 1,
            },
          }}
        >
          <CustomBottom
            onClick={() => handleCheck("openCheck_in")}
            style={{
              p: "1px 15px",
              "@media(max-width: 600px)": {
                p: "1px 10px",
              },
            }}
          >
            Check-In
          </CustomBottom>
          <CustomBottom
            onClick={() => handleCheck("openCheck_out")}
            style={{
              p: "1px 15px",
              "@media(max-width: 600px)": {
                p: "1px 10px",
              },
            }}
          >
            Check-out
          </CustomBottom>
        </Box>
      </CommonHeader>
      <Grid container rowSpacing={2} columnSpacing={2} mt={2}>
        {/* <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"300"} type={"Total Working Days"} />
        </Grid>
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"03"} type={"Public Holidays"} />
        </Grid> */}
        <Grid item xs={6} sm={4} md={4}>
          <Card
            employeeNum={data?.totalLeaves || "0"}
            type={"Total Leaves"}
            style={{
              "@media(max-width: 6000px)": {
                padding: "9px",
              },
            }}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={4}>
          <Card
            employeeNum={data?.usedLeaves || "0"}
            type={"Used Leave"}
            style={{
              "@media(max-width: 6000px)": {
                padding: "9px",
              },
            }}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={4}>
          <Card
            employeeNum={data?.unusedLeaves || "0"}
            type={"Unused Leave"}
            style={{
              "@media(max-width: 6000px)": {
                padding: "9px",
              },
            }}
          />
        </Grid>
      </Grid>

      <Box sx={{ marginTop: "2rem" }}>
        <Grid container rowSpacing={2} columnSpacing={2}>
          {/* <Grid item xs={12} md={3.5}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                graphTitle={"Working Days"}
                legendPosition={"bottom"}
                pieHeight={"100%"}
                labels={["All", "WORKING DAYS", "PUBLIC HOLIDAYS"]}
                colors={["#CDE7FF", "#4ABC04", "#FF0000"]}
                series={[60, 40, 20]}
              />
            </CustomBox>
          </Grid> */}
          <Grid item xs={12}  md={6}>
            <LeaveGraph title={"Total Leaves"} />
          </Grid>
          <Grid item xs={12} md={6}>
            <AttendanceGraph />
          </Grid>
        </Grid>
      </Box>
      <Grid container rowSpacing={2} columnSpacing={2}>
        <Grid item xs={12} sm={12} md={12}>
          <DashbordLeaveList />
        </Grid>
      </Grid>
      {/*Check in */}
      <ConfirmDialog open={openCheck.openCheck_in} handleClose={() => handleCheck("openCheck_in")}>
        <CommonHeader title={"Check-In"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_in")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <RemotePunch openCheck={openCheck} />
      </ConfirmDialog>
      {/*Check Out */}
      <ConfirmDialog open={openCheck.openCheck_out} handleClose={() => handleCheck("openCheck_out")}>
        <CommonHeader title={"Check-Out"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_out")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <RemotePunch openCheck={openCheck} />
      </ConfirmDialog>
    </Box>
  );
};

// const More = (params) => {
//   return (
//     <Link
//       to={`/HrManagement/leaveDetails/${params.row._id}`}
//       style={{ textDecoration: "none", color: "#FFC857" }}
//     >
//       View
//     </Link>
//   );
// };
