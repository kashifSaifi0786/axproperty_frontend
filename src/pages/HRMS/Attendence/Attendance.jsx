import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Grid } from "@mui/material"; // import { CustomBox } from "../../../components/HrManagements/CustomBox";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { HrmsStatusObj, isAdmin } from "../../../utils/menuItems"; // import { formatDate } from "../../../utils/commonMethods";

import { statusColor } from "../../../utils/menuItems";
import AttDashboardGraph from "../../../components/HrManagements/AttDashboardGraph";
import { checkPermission, formatDate } from "../../../utils/commonMethods";
import IssueList from "../../../components/HrManagements/Attendance/IssueList";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import {
  useApproveAttendanceMutation,
  useGetAttendaceDataQuery,
  useGetUnApprovedAttendaceDataQuery,
} from "../../../store/services/attendance";

import ExportModule from "../../../components/HrManagements/Attendance/ExportModul";
import { toast } from "react-toastify";
import {
  useGetHrmsAdminSettingsQuery,
  useToggleHrmsAdminSettingsMutation,
} from "../../../store/services/hrmsSettings";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import { useUserPermission } from "../../../hooks/user";
import dayjs from "dayjs";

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
    pageSize: 20,
  });
  const [paginationModelUnAppAtt, setPaginationModelUnAppAtt] = useState({
    page: 0,
    pageSize: 20,
  });

  const today = dayjs();
  const isFirstDay = today.date() === 1;

  const startDate = isFirstDay
    ? today.subtract(1, "month").startOf("month")
    : today.startOf("month");

  const endDate = today;

  const [search, setSearch] = useState("");
  const [searchUnAppAtt, setSearchUnAppAtt] = useState("");
  const [attSearch, setAttSearch] = useState("");
  const [attSearchUnAppAtt, setAttSearchUnAppAtt] = useState("");
  const [attStartDate, setAttStartDate] = useState(startDate);
  const [attStartDateUnAppAtt, setAttStartDateUnAppAtt] = useState(startDate);
  const [attEndDate, setAttEndDate] = useState(endDate);
  const [attEndDateUnAppAtt, setAttEndDateUnAppAtt] = useState(endDate);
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

  const [toggleAttendanceApproval, { isLoading: updateSettingsLoading }] =
    useToggleHrmsAdminSettingsMutation();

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
        startDate={attStartDateUnAppAtt}
        endDate={attEndDateUnAppAtt}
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
        startDate={attStartDate}
        endDate={attEndDate}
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
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  return checkPermission(perm, "HRMS", "viewAttendanceDetails", auth?.role) ||
    auth?._id === user ? (
    <Link
      to={`/HrManagement/${endpoint}/${id}`}
      style={{ textDecoration: "none", color: "#FFC857" }}
    >
      View
    </Link>
  ) : null;
};

export const ApproveAttAction = (params) => {
  const { _id: id } = params.row;
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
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
      {checkPermission(perm, "HRMS", "attendanceApproval", auth?.role) && (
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
