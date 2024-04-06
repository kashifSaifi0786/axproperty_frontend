import React, { useCallback, useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link } from "react-router-dom";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { Card } from "../../../components/HrManagements/Card";
import CheckBox from "../../../components/HrManagements/CustomCheckBox";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import CheckInComponent from "../../../components/HrManagements/CheckInComponent";
import { columns } from "../../HRMS/Leaves/AllLeaveList";
import { formatDate } from "../../../utils/commonMethods";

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

export const AgentDashboard = () => {
  const [openCheck, setOpenCheck] = useState({
    openCheck_in: false,
    openCheck_out: false,
  });
  const [selectedOption, setSelectedOption] = useState("Meeting");
  const [developer, setDeveloper] = useState([]);
  const [leaves, setLeave] = useState([]);
  const [todayMeeting, setTodayMeeting] = useState([]);
  const [leaveData, setLeaveData] = useState([]);
  const [rowCountState, setRowCountState] = useState(0);

  const [formData, setFormData] = useState({
    meeting: "",
    developer: "",
  });

  const handleCheckboxChange = useCallback((option) => {
    setSelectedOption(option);
  }, []);

  const handleCheck = (type) => {
    setOpenCheck((prevState) => ({
      ...prevState,
      [type]: !prevState[type],
    }));
  };

  useEffect(() => {
    const getDeveloper = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.getDeveloperOptions}`);
        setDeveloper(data?.options);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    const getTodayMeeting = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.todaysMeetings}`);
        setTodayMeeting(data?.options);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getDeveloper();
    getTodayMeeting();
  }, []);

  const handleFormChange = (e) => {
    setFormData((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    const getAllLeaves = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsLeave}?page=1`);
        setLeave(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      
    };

    getAllLeaves();
    
  }, []);

  return (
    <Box>
      <CommonHeader
        title={"Welcome Jason Porter!"}
        style={{
          borderBottom: "none",
          "@media(max-width: 600px)": {
            fontSize: "12px",
            justifyContent: "center",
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
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"300"} type={"Total Working Days"} />
        </Grid>
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"03"} type={"Public Holidays"} />
        </Grid>
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"03"} type={"Total Leaves"} />
        </Grid>
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"03"} type={"Used Leave"} />
        </Grid>
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"09"} type={"Unused Leave"} />
        </Grid>
      </Grid>

      <Box sx={{ marginTop: "2rem" }}>
        <Grid container rowSpacing={2} columnSpacing={2}>
          <Grid item xs={12} md={3.5}>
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
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                legendPosition={"bottom"}
                pieHeight={"100%"}
                graphTitle={"Total Leaves"}
                labels={["ALL", "APPROVED", "REJECTED"]}
                colors={["#CDE7FF", "#4ABC04", "#FF0000"]}
                series={[100, 80, 40]}
              />
            </CustomBox>
          </Grid>
          <Grid item xs={12} md={4.5}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                graphTitle={"Attendence"}
                legendPosition={"right"}
                pieHeight={"100%"}
                labels={["TOTAL", "PRESENT", "ON LEAVE", "HALF DAY", "ABSENT"]}
                colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FFE500", "#FF0000"]}
                series={[100, 30, 20, 40, 200]}
              />
            </CustomBox>
          </Grid>
        </Grid>
      </Box>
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
          
          />
        </Grid>
      </Grid>
      {/*Check in */}
      <ConfirmDialog open={openCheck.openCheck_in}>
        <CommonHeader title={"Check-In"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_in")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <CheckInComponent />
      </ConfirmDialog>
      {/*Check Out */}
      <ConfirmDialog open={openCheck.openCheck_out}>
        <CommonHeader title={"Check-Out"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_out")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <Box sx={{ display: "flex", gap: 10, merginTop: "1rem" }}>
          <CheckBox
            label={"Meeting"}
            checked={selectedOption === "Meeting"}
            onChange={() => handleCheckboxChange("Meeting")}
          />
          <CheckBox
            label={"Developer"}
            checked={selectedOption === "Developer"}
            onChange={() => handleCheckboxChange("Developer")}
          />
        </Box>

        {selectedOption === "Meeting" && (
          <CustomSelect
            value={formData.meeting}
            labelStyle={{ marginTop: "1rem" }}
            name="meeting"
            handleChange={handleFormChange}
            label="Select Meeting"
            items={todayMeeting}
          />
        )}
        {selectedOption === "Developer" && (
          <CustomSelect
            value={formData.developer}
            labelStyle={{ marginTop: "1rem" }}
            name="developer"
            handleChange={handleFormChange}
            // handleBlur={handleBlur}
            label="Select Developer"
            items={developer}
          />
        )}
        <CustomBottom style={{ marginTop: "2rem", width: "40%" }}>
          Submit
        </CustomBottom>
      </ConfirmDialog>
    </Box>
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

