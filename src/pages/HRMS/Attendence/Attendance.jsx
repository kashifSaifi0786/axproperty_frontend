import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Grid } from "@mui/material";
// import { CustomBox } from "../../../components/HrManagements/CustomBox";
// import { Card } from "../../../components/HrManagements/Card";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
// import { MoreVert } from "@mui/icons-material";
// import { Menu } from "@mui/material";
import { Link } from "react-router-dom";
// import { MenuItem } from "@mui/material";
// import CustomGraph from "../../../components/HrManagements/CustomGraph";
// import { AgentAttendence } from "./AgentAttendence";
import { useSelector } from "react-redux";
import { HrmsStatusObj, isAdmin } from "../../../utils/menuItems";
// import { formatDate } from "../../../utils/commonMethods";
import { userTypes } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";
//import TotalEmp from "../../../components/HrManagements/TotalEmp";
import AttDashboardGraph from "../../../components/HrManagements/AttDashboardGraph";
import { formatDate } from "../../../utils/commonMethods";
import IssueList from "../../../components/HrManagements/Attendance/IssueList";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import {
  useApproveAttendanceMutation,
  useGetAttendaceDataQuery,
  useGetUnApprovedAttendaceDataQuery,
} from "../../../store/services/attendance";
// import { FileDownload } from "@mui/icons-material";
// import ExportAtt from "../../../components/HrManagements/Attendance/ExportAtt";
// import BasicDialog from "../../../components/BasicDialog";
import ExportModule from "../../../components/HrManagements/Attendance/ExportModul";
import { toast } from "react-toastify";
import {
  useGetHrmsAdminSettingsQuery,
  useToggleHrmsAdminSettingsMutation,
} from "../../../store/services/hrmsSettings";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";

//columns
export const attColumns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "createdAt",
    headerName: "Date",
    minWidth: 100,
    valueGetter: (params) => formatDate(params.row.createdAt),
    flex: 1,
  },
  {
    field: "punchedIn",
    headerName: "Check-in Time",
    valueGetter: (params) => {
      const punchedIn = params.row?.punchedIn;
      if (!punchedIn) return "-";

      const date = new Date(punchedIn);
      return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchInMeetingLocation",
    headerName: "Check-in Location",
    valueGetter: (params) => params.row?.punchInMeetingLocation ?? "-",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedOut",
    headerName: "Check-out Time",
    valueGetter: (params) => {
      const punchedOut = params.row?.punchedOut;
      if (!punchedOut) return "-";

      const date = new Date(punchedOut);
      return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchOutMeetingLocation",
    headerName: "Check-out Location",
    valueGetter: (params) => params.row?.punchOutMeetingLocation ?? "-",
    minWidth: 100,
    flex: 1,
  },
  // {
  //   field: "punchedInType",
  //   headerName: "Punch Type",
  //   renderCell: (params) => {
  //     const punchedInType = [params.row.punchedInType] || "";
  //     return <Typography>{punchType[punchedInType]}</Typography>;
  //   },
  //   minWidth: 150,
  //   flex: 1,
  // },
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
    minWidth: 100,
    flex: 1,
  },
];

const columns = [
  ...attColumns,
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <AttAction {...params} />,
    sortable: false,
    minWidth: 100,
    flex: 1,
  },
];

// un-approved att columns
export const unApprovedAttColumns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "createdAt",
    headerName: "Date",
    minWidth: 100,
    valueGetter: (params) => formatDate(params.row.createdAt),
    flex: 1,
  },
  {
    field: "punchedIn",
    headerName: "Check-in Time",
    valueGetter: (params) => {
      const punchedIn = params.row?.punchedIn;
      if (!punchedIn) return "-";

      const date = new Date(punchedIn);
      return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchInMeetingLocation",
    headerName: "Check-in Location",
    valueGetter: (params) => params.row?.punchInMeetingLocation ?? "-",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedOut",
    headerName: "Check-out Time",
    valueGetter: (params) => {
      const punchedOut = params.row?.punchedOut;
      if (!punchedOut) return "-";

      const date = new Date(punchedOut);
      return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchOutMeetingLocation",
    headerName: "Check-out Location",
    valueGetter: (params) => params.row?.punchOutMeetingLocation ?? "-",
    minWidth: 100,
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
    minWidth: 100,
    flex: 1,
  },
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <ApproveAttAction {...params} />,
    sortable: false,
    minWidth: 100,
    flex: 1,
  },
];

const Attendance = () => {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [paginationModelUnAppAtt, setPaginationModelUnAppAtt] = useState({
    page: 0,
    pageSize: 10,
  });
  const [search, setSearch] = useState("");
  const [searchUnAppAtt, setSearchUnAppAtt] = useState("");
  const [attSearch, setAttSearch] = useState("");
  const [attSearchUnAppAtt, setAttSearchUnAppAtt] = useState("");
  const [attStartDate, setAttStartDate] = useState("");
  const [attStartDateUnAppAtt, setAttStartDateUnAppAtt] = useState("");
  const [attEndDate, setAttEndDate] = useState("");
  const [attEndDateUnAppAtt, setAttEndDateUnAppAtt] = useState("");
  // const { teams } = useSelector((state) => state.teams);
  const { data: settingsRes, isLoading: getSettingsLoading } =
    useGetHrmsAdminSettingsQuery();

  const settings = settingsRes?.data;

  const { data, isFetching } = useGetAttendaceDataQuery({
    page: paginationModel.page + 1,
    search: attSearch,
    startDate: attStartDate,
    endDate: attEndDate,
  });

  const { data: _data, isFetching: _isFetching } =
    useGetUnApprovedAttendaceDataQuery({
      page: paginationModelUnAppAtt.page + 1,
      search: attSearchUnAppAtt,
      startDate: attStartDateUnAppAtt,
      endDate: attEndDateUnAppAtt,
    });

  const [
    toggleAttendanceApproval,
    { isLoading: updateSettingsLoading, isSuccess, isError },
  ] = useToggleHrmsAdminSettingsMutation();

  useEffect(() => {
    const myTimeout = setTimeout(() => {
      setAttSearch(search);
    }, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [search]);

  useEffect(() => {
    const unAppAttTimeout = setTimeout(() => {
      setAttSearchUnAppAtt(searchUnAppAtt);
    }, 1000);

    return () => {
      clearTimeout(unAppAttTimeout);
    };
  }, [searchUnAppAtt]);

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  const handleToggle = async () => {
    try {
      await toggleAttendanceApproval(
        !settings?.approveBasedAttendance
      ).unwrap();
    } catch (error) {
      toast.error(
        `Toggle failed : ${error?.data?.message || "Something went wrong"}`
      );
    }
  };

  // const modifiedExportData = useMemo(() => {
  //   let result = data?.data?.map((item) => {
  //     const userId = item.user;
  //     const team = checkInTeam(teams, { _id: userId });

  //     return {
  //       "Employee Name": `${item.name} ${item.lastName}`,
  //       Date: formatDate(item.createdAt),
  //       Role: userTypes[item.role],
  //       "Email Address": item.email,
  //       "Mobile No.": item.mobile?.replace("+", ""),
  //       Status: HrmsStatusObj[item.status],
  //       Team: team?.name,
  //     };
  //   });
  //   return result;
  // }, [data?.data]);

  return (
    <Box sx={{ width: "100%" }}>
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
            fontWeight: 600,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <UserLable />

          <Grid
            item
            xs={12}
            md={12}
            sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2 }}
          >
            <DetailsSubTitle
              title={"Auto Approve Attendance"}
              sx={{ fontWeight: "bold" }}
            />
            {/* <Switch checked={isPoolRestricted} onChange={handleSwitchChange} /> */}
            {updateSettingsLoading || getSettingsLoading ? (
              <CircularProgress size={24} />
            ) : settings?.approveBasedAttendance ? (
              <img
                src="/off.svg"
                alt="Off"
                width="50px"
                height="50px"
                style={{ cursor: "pointer" }}
                onClick={handleToggle}
              />
            ) : (
              <img
                src="/on.svg"
                alt="On"
                width="50px"
                height="50px"
                style={{ cursor: "pointer" }}
                onClick={handleToggle}
              />
            )}
          </Grid>
        </Typography>
      </Box>
      <AttDashboardGraph title={"Today Attdendance"} />
      {/* Un Approved Attendance table */}
      <HrBasicTable
        columns={unApprovedAttColumns}
        rows={_data?.data}
        title="Un-Approved Attendance"
        getRowId={(row) => row._id}
        rowCountState={_data?.pagination?.totalItem}
        paginationModel={paginationModelUnAppAtt}
        exportHide
        customButtons={<ExportModule search={searchUnAppAtt} />}
        setPaginationModel={setPaginationModelUnAppAtt}
        handleSearchChange={(v) =>
          handleSearchChange(v, setSearchUnAppAtt, setPaginationModelUnAppAtt)
        }
        setStartDate={(v) =>
          handleSearchChange(
            v,
            setAttStartDateUnAppAtt,
            setPaginationModelUnAppAtt
          )
        }
        setEndDate={(v) =>
          handleSearchChange(
            v,
            setAttEndDateUnAppAtt,
            setPaginationModelUnAppAtt
          )
        }
        loading={_isFetching}
      />
      {/* Approved attendance table */}
      <HrBasicTable
        columns={columns}
        rows={data?.data}
        title="Attendance"
        getRowId={(row) => row._id}
        rowCountState={data?.pagination?.totalItem}
        paginationModel={paginationModel}
        exportHide
        customButtons={<ExportModule search={search} />}
        setPaginationModel={setPaginationModel}
        handleSearchChange={(v) =>
          handleSearchChange(v, setSearch, setPaginationModel)
        }
        setStartDate={(v) =>
          handleSearchChange(v, setAttStartDate, setPaginationModel)
        }
        setEndDate={(v) =>
          handleSearchChange(v, setAttEndDate, setPaginationModel)
        }
        loading={isFetching}
      />
      {/* issue */}
      <IssueList />
    </Box>
  );
};
export default Attendance;

export const AttAction = (params) => {
  const { user, _id } = params.row;
  const id = params.type === "details" ? _id : user;
  const endpoint =
    params.type === "details" ? "attendenceDetails" : "individualAtt";

  return (
    <>
      <Link
        to={`/HrManagement/${endpoint}/${id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};

export const ApproveAttAction = (params) => {
  const { _id: id } = params.row;
  const { auth } = useSelector((state) => state.auth);
  const [approveAttendance, { isLoading, isSuccess, isError, error }] =
    useApproveAttendanceMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success("Attendance approved successfully");
    }
    if (isError) {
      toast.error(
        `Approval failed : ${error?.data?.message || "Something went wrong"}`
      );
    }
  }, [isSuccess, isError, error]);

  return (
    <>
      {isAdmin.includes(auth?.role) && (
        <div
          onClick={() => approveAttendance(id)}
          style={{
            textDecoration: "none",
            color: "#FFC857",
            cursor: isLoading ? "not-allowed" : "pointer",
            opacity: isLoading ? 0.5 : 1,
          }}
        >
          {isLoading ? "Approving..." : "Mark Approve"}
        </div>
      )}
    </>
  );
};
