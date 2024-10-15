import React, { useState, useMemo, useEffect } from "react";
import Header from "../../components/Meeting/Header";
import BasicTable from "../../components/BasicTable";
import { Delete, MoreVert } from "@mui/icons-material";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  checkInTeam,
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../utils/commonMethods";
import ConfirmDialog from "../../components/ConfirmDialog";
import { API_AXIOS } from "../../http/interceptor";
import { getMeetings } from "../../store/reducers/meeting";
import { toast } from "react-toastify";
import Apis from "../../utils/apis";
import { isAdmin, meetingStatus, userTypes } from "../../utils/menuItems";
import {
  meetingsApi,
  useGetMeetingsDataQuery,
} from "../../store/services/meetings";
import ServerTable from "../../components/ServerTable";
import { useGetDashboardMeetingQuery } from "../../store/services/meetingDashboard";
import DownloadExcel from "../../components/DownloadExcel";

const MeetingList = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { meetings } = useSelector((state) => state.meetings);
  const { users } = useSelector((state) => state.users);
  const { teams } = useSelector((state) => state.teams);
  const { advanceSearch } = useSelector((state) => state.advanceSearch);
  const { type, exist, query } = useSelector((state) => state.query);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const { refetch: dashMeetRefetch } = useGetDashboardMeetingQuery();

  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 20,
  });

  const checkQuery = type === "meeting";
  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    ...(checkQuery && query),
  };
  const { data, isFetching } = useGetMeetingsDataQuery(params);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setSearch(searchValue);
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);
  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        Apis.deleteMeetingsById,
        rowSelectionModel
      );
      setRowSelectionModel([]);

      dispatch(meetingsApi.util.invalidateTags(["Meetings"]));
      dashMeetRefetch();
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const handleOpen = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select atleast 1 Meeting");
      return;
    }
    setOpenDelete(true);
  };

  const columns = [
    {
      field: "clientName",
      headerName: "Client Name",
      valueGetter: (params) => params.row.lead?.clientName,
      renderCell: (params) => (
        <Link to={`/meetings/${params.row._id}`}>
          {params.row.lead?.clientName}
        </Link>
      ),
      minWidth: 180,
      flex: 1,
    },
    {
      field: "clientMobile",
      headerName: "Client Mobile",
      valueGetter: (params) => params.row.lead?.clientMobile,
      minWidth: 180,
      flex: 1,
    },
    {
      field: "productPitch",
      headerName: "Product Pitch",
      minWidth: 180,
      flex: 1,
    },
    {
      field: "self",
      headerName: "Self",
      valueGetter: (params) => (params.row.self ? "yes" : "No"),
      minWidth: 160,
      flex: 1,
    },

    {
      field: "meetingDate",
      headerName: "Meeting Date",
      valueGetter: (params) => formatDate(params.row.scheduleDate),
      minWidth: 180,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) => {
        const meetings = params.row.meetings;
        const lastIndex = meetings?.length - 1;
        return meetingStatus[
          meetings?.length > 0 ? meetings[lastIndex]?.status : ""
        ];
      },
      minWidth: 180,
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

  const exportColumns = [
    ...columns,
    {
      field: "createdBy",
      headerName: "Created By",
      valueGetter: (params) => {
        const createdBy = params.row.createdBy;

        return `${createdBy?.name} (${userTypes[createdBy?.role]})`;
      },
      minWidth: 120,
      flex: 1,
    },
    {
      field: "team",
      headerName: "Team",
      valueGetter: (params) => {
        const createdBy = params.row.createdBy;
        const team = checkInTeam(teams, createdBy);

        return `Sr Manager: ${team?.srManager?.name}\n Manager: ${team?.manager?.name}\n Team Lead: ${team?.teamLead?.name}`;
      },
      minWidth: 120,
      flex: 1,
    },
    {
      field: "participants",
      headerName: "Participants",
      valueGetter: (params) => {
        const agents = params.row.agents || [];
        let text = "";
        users?.filter((user) => {
          if (agents.includes(user._id)) {
            text = text + `${user.name} (${userTypes[user.role]})\n`;
            return true;
          }
          return false;
        });

        return text;
      },
      minWidth: 120,
      flex: 1,
    },
    {
      field: "followUps",
      headerName: "Follow Ups",
      valueGetter: (params) => {
        const meetings = params.row.meetings || [];
        let text = "";
        meetings?.forEach((meet, index) => {
          text = text + `Meeting ${index + 1}\n\n`;
          text =
            text +
            `Date: ${formatDate(meet?.scheduleDate)}, ${formatTime(
              meet?.scheduleDate
            )}\n`;
          text = text + "Location: " + meet.location + "\n";
          text = text + "Remarks: " + meet.remarks + "\n";
          text = text + "Status: " + meetingStatus[meet?.status] + "\n\n";
        });

        return text;
      },
      minWidth: 120,
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Created At",
      valueGetter: (params) =>
        `${formatTime(params.row.createdAt)} ${formatDate(
          params.row.createdAt
        )}`,
      minWidth: 170,
      flex: 1,
    },
    {
      field: "updatedAt",
      headerName: "Last Update",
      valueGetter: (params) =>
        `${formatTime(params.row.updatedAt)} ${formatDate(
          params.row.updatedAt
        )}`,
      minWidth: 170,
      flex: 1,
    },
  ];

  // const advanceSearchMeeting = useMemo(() => {
  //   if (exist === true && type === "meeting") {
  //     return advanceSearch;
  //   } else {
  //     return meetings;
  //   }
  // }, [advanceSearch, meetings, exist, type]);

  return (
    <>
      <Header />

      <ServerTable
        title={`All Meetings`}
        columns={
          auth?.role === "sup_admin" ||
          auth?.role === "sub_admin" ||
          auth?.role === "sr_manager" ||
          auth?.role === "manager"
            ? exportColumns
            : columns
        }
        rows={data?.data}
        getRowId={(row) => row._id}
        rowCountState={data?.pagination?.totalItem}
        paginationModel={paginationModel}
        setPaginationModel={(newModel) => {
          updateSearchParams(setSearchParams, { page: newModel?.page });
          setPaginationModel(newModel);
        }}
        onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        rowSelectionModel={rowSelectionModel}
        onSearchChange={(v) => setSearchValue(v)}
        loading={isFetching}
        customButtons={
          <>
            {isAdmin.includes(auth?.role) && (
              <DownloadExcel
                api={Apis.meeting}
                params={params}
                module={"Meetings"}
              />
            )}
            {auth?.role === "sup_admin" && (
              <IconButton color="custom" onClick={handleOpen}>
                <Delete />
              </IconButton>
            )}
          </>
        }
        sx={{
          "& .schedule": {
            backgroundColor: "#b9d5ff91",
            color: "#1a3e72",
          },
          "& .reschedule": {
            backgroundColor: "#ff943975",
            color: "#1a3e72",
          },
          "& .conducted": {
            backgroundColor: "#ECFFDC",
            color: "#1a3e72",
          },
        }}
        getRowClassName={(params) => {
          const meetings = params.row?.meetings;
          const lastIndex = meetings?.length > 0 ? meetings.length - 1 : 0;

          if (
            meetings?.length > 0 &&
            meetings[lastIndex]?.status === "schedule"
          ) {
            return "schedule";
          } else if (
            meetings?.length > 0 &&
            meetings[lastIndex]?.status === "reschedule"
          ) {
            return "reschedule";
          } else if (
            meetings?.length > 0 &&
            meetings[lastIndex]?.status === "conducted"
          ) {
            return "conducted";
          }
        }}
      />

      {/* <BasicTable
        title={"All Meetings"}
        columns={
          auth?.role === "sup_admin" ||
          auth?.role === "sub_admin" ||
          auth?.role === "sr_manager" ||
          auth?.role === "manager"
            ? exportColumns
            : columns
        }
        rows={advanceSearchMeeting}
        getRowId={(row) => row._id}
        customButtons={
          <>
            {auth?.role === "sup_admin" && (
              <IconButton color="custom" onClick={handleOpen}>
                <Delete />
              </IconButton>
            )}
          </>
        }
        onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        rowSelectionModel={rowSelectionModel}
        sx={{
          "& .schedule": {
            backgroundColor: "#b9d5ff91",
            color: "#1a3e72",
          },
          "& .reschedule": {
            backgroundColor: "#ff943975",
            color: "#1a3e72",
          },
          "& .conducted": {
            backgroundColor: "#ECFFDC",
            color: "#1a3e72",
          },
        }}
        getRowClassName={(params) => {
          const meetings = params.row?.meetings;
          const lastIndex = meetings?.length > 0 ? meetings.length - 1 : 0;

          if (
            meetings?.length > 0 &&
            meetings[lastIndex]?.status === "schedule"
          ) {
            return "schedule";
          } else if (
            meetings?.length > 0 &&
            meetings[lastIndex]?.status === "reschedule"
          ) {
            return "reschedule";
          } else if (
            meetings?.length > 0 &&
            meetings[lastIndex]?.status === "conducted"
          ) {
            return "conducted";
          }
        }}
      /> */}
      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete`}
        actionButtonLabel={"Delete"}
        loading={loading}
        handleConfirm={handleDelete}
        handleClose={() => setOpenDelete(false)}
      />
    </>
  );
};

const More = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const { auth } = useSelector((state) => state.auth);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <MoreVert sx={{ cursor: "pointer" }} onClick={handleClick} />
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <Link to={`/meetings/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <Link to={`/meetings/addMeeting?type=meeting&id=${params.row._id}`}>
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
      </Menu>
    </>
  );
};

export default MeetingList;
