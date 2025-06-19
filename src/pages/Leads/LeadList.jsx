import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import BasicTable from "../../components/BasicTable";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/Lead/Header";
import {
  Assignment,
  Delete,
  MoreVert,
  AutoMode,
  Backup,
} from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import BasicSelect from "../../components/BasicSelect";
import BasicDialog from "../../components/BasicDialog";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import { WhatsApp } from "@mui/icons-material";
import {
  leadTypeObj,
  status,
  statusObj,
  userTypes,
} from "../../utils/menuItems";
import {
  checkInTeam,
  filterArr,
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import { leadsApi, useGetLeadsDataQuery } from "../../store/services/leads";
import { useGetAssignUsersQuery } from "../../store/services/assigningUsers";
import DownloadExcel from "../../components/DownloadExcel";
import SelectProject from "../Projects/SelectProject";
import DetailsItem from "../../components/Lead/DetailsItem";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

// const socket = io("http://localhost:5000/");

const LeadList = () => {
  const dispatch = useDispatch();
  const { leads } = useSelector((state) => state.leads);
  const { teams } = useSelector((state) => state.teams);
  const { auth } = useSelector((state) => state.auth);
  const { advanceSearch } = useSelector((state) => state.advanceSearch);
  const { type, exist, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [openStatusChange, setOpenStatusChange] = useState(false);
  const [leadType, setLeadType] = useState(
    localStorage.getItem("leadType") || "lead"
  );
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 20,
  });
  const checkQuery = type === "lead";

  //lead pool
  const isLeadPool = searchParams.get("leadpool");
  const [projectId, setProjectId] = useState("");

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    type: leadType,
    ...(isLeadPool && projectId && { projectId }),
    ...(checkQuery && query),
    // type: "calling_data",
    // status: searchParams.get("status") || "",
    // srManager: searchParams.get("srManager") || "",
    // manager: searchParams.get("manager") || "",
    // assistantManager: searchParams.get("assistantManager") || "",
    // teamLead: searchParams.get("teamLead") || "",
    // agent: searchParams.get("agent") || "",
    // startDate: searchParams.get("startDate") || "",
    // endDate: searchParams.get("endDate") || "",
  };
  const { data, isFetching } = useGetLeadsDataQuery(params);

  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";
  const isAdminSrManager = isAdmin || auth?.role === "sr_manager";
  const adminToManager = isAdminSrManager || auth?.role === "manager";
  const assignPermission = auth?.role !== "agent";

  useEffect(() => {
    setPaginationModel((model) => ({
      ...model,
      page: searchParams.get("page"),
    }));
  }, [searchParams.get("page")]);

  useEffect(() => {
    if (!isLeadPool) {
      setProjectId("");
    }
  }, [isLeadPool]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setSearch(searchValue);
      // setSearchParams({ page: 0 });
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);

  const handleClickOpen = (lead) => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Lead");
      return;
    }
    setOpen(true);
  };

  const handleClose = () => {
    setRowSelectionModel([]);
    setOpen(false);
  };

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Lead");
      return;
    }
    setOpenDelete(true);
  };

  const handleOpenStatusChange = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Lead");
      return;
    }
    setOpenStatusChange(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        Apis.deleteLeadsByIds,
        rowSelectionModel
      );
      setRowSelectionModel([]);

      dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const defaultBulkStatusChangeData = {
    selectedStatus: null,
    followUpTime: null,
    comments: "",
  };
  const [bulkStatusChangeData, setBulkStatusChnageData] = useState(
    defaultBulkStatusChangeData
  );

  const changeBulkStatusData = (field, value) => {
    setBulkStatusChnageData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCloseStatusChange = () => {
    setOpenStatusChange(false);
    setBulkStatusChnageData(defaultBulkStatusChangeData);
    setRowSelectionModel([]);
  };
  const submitBulkStatusChange = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.bulkStatusUpdateById, {
        _ids: rowSelectionModel,
        status: bulkStatusChangeData.selectedStatus,
        followUpTime: bulkStatusChangeData.followUpTime,
        comments: bulkStatusChangeData.comments,
      });
      dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success(data?.message);
      handleCloseStatusChange();
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const [isOpenSendToPoolDialog, setIsOpenSendToPoolDialog] = useState(false);
  const handleCancelSendToPool = () => {
    setRowSelectionModel([]);
    setIsOpenSendToPoolDialog(false);
  };
  const handleOpenSendToPool = () => {
    if (rowSelectionModel?.length === 0) {
      toast.success("Please select at least 1 Lead");
      return;
    }
    setIsOpenSendToPoolDialog(true);
  };

  const sendBulkLeadToPool = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.sendToLeadPool, {
        _ids: rowSelectionModel,
      });
      dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success(data?.message);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
    setIsOpenSendToPoolDialog(false);
  };

  const columns = [
    {
      field: "source",
      headerName: "Source",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "name",
      headerName: "Project",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "clientName",
      headerName: "Client Name",
      renderCell: (params) => (
        <Tooltip title={params.row.clientName}>
          <Link to={`/leads/${params.row._id}`}>{params.row.clientName}</Link>
        </Tooltip>
      ),
      minWidth: 200,
      flex: 1,
    },
    {
      field: "clientMobile",
      headerName: "Client Mobile",
      valueGetter: (params) =>
        params.row.clientMobile ? params.row.clientMobile : "Restricted",
      minWidth: 120,
      flex: 1,
    },

    {
      field: "clientEmail",
      headerName: "Client Email",
      valueGetter: (params) =>
        params.row.clientEmail ? params.row.clientEmail : "Restricted",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "type",
      headerName: "Type",
      valueGetter: (params) => leadTypeObj[params.row.type],
      minWidth: 120,
      flex: 1,
    },
    {
      field: "whatsapp",
      headerName: "Whatsapp Link",
      renderCell: (params) =>
        params.row.whatsapp ? (
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Link target="_blank" to={params.row.whatsapp}>
              <WhatsApp sx={{ color: "#25d366", cursor: "pointer" }} />
            </Link>
          </Box>
        ) : (
          <Box>Restricted</Box>
        ),
      minWidth: 120,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) => statusObj[params.row.status],
      minWidth: 120,
      flex: 1,
    },
    {
      field: "assign",
      headerName: "Assigned",
      valueFormatter: ({ value }) =>
        `${value?.name}(${userTypes[value?.role]})`,
      renderCell: (params) => (
        <Box>
          {params.row.assign?.name}
          <span style={{ fontSize: 12, color: "gray" }}>
            ({userTypes[params.row.assign?.role]})
          </span>
        </Box>
      ),
      minWidth: 120,
      flex: 1,
    },
    {
      field: "assignedAt",
      headerName: "Assigned At",
      valueFormatter: ({ value }) =>
        value ? `${formatTime(value)} ${formatDate(value)}` : "-",
      minWidth: 170,
      flex: 1,
    },
    {
      field: "self",
      headerName: "Self",
      valueGetter: (params) => (params.row.self ? "yes" : "No"),
      minWidth: 80,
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
    {
      field: "claimedAt",
      headerName: "Claimed At",
      valueFormatter: ({ value }) =>
        value ? `${formatTime(value)} ${formatDate(value)}` : "-",
      minWidth: 170,
      flex: 1,
    },
    {
      field: "claimCount",
      headerName: "Claim Count",
      valueFormatter: ({ value }) => value || 0,
      minWidth: 170,
      flex: 1,
    },
    {
      field: "srManager",
      headerName: "Team",
      minWidth: 120,
      valueGetter: (params) => {
        const assign = params.row.assign;
        const team = checkInTeam(teams, assign);

        return `Sr Manager: ${team?.srManager?.name}\n Manager: ${team?.manager?.name}\n Team Lead: ${team?.teamLead?.name}`;
      },
      flex: 1,
    },
    // {
    //   field: "notes",
    //   headerName: "Note",
    //   minWidth: 120,
    //   valueGetter: (params) => {
    //     const assign = params.row.notes.;
    //     const team = checkInTeam(teams, assign);

    //     return `Sr Manager: ${team?.srManager?.name}\n Manager: ${team?.manager?.name}\n Team Lead: ${team?.teamLead?.name}`;
    //   },
    //   flex: 1,
    // },
    {
      field: "notes",
      headerName: "Notes",
      minWidth: 120,
      valueGetter: (params) => {
        const notes = params.row.notes;
        if (!notes || notes.length === 0) return "No notes available";

        const formattedNotes = notes.map((note, index) => {
          const noteContent = note.note || "No content";
          const createdByName = note.createdByName || "Unknown";
          const createdAt =
            `${formatDate(note.createdAt)} ${formatTime(note.createdAt)}` ||
            "No date available";
          return `Note ${
            index + 1
          }:- ${" "}${noteContent}\nCreated by: ${createdByName}\nDate: ${createdAt}\n`;
        });
        return formattedNotes.join("\n");
      },
      flex: 1,
    },
    {
      field: "comments",
      headerName: "Comments",
      valueGetter: (params) => params?.row?.comments,
      minWidth: 170,
      flex: 1,
    },
  ];

  return (
    <Box>
      <Header leadType={leadType} setLeadType={setLeadType} />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
          px: 2,
        }}
      ></Box>

      <ServerTable
        title={
          // true ? (
          //   <SelectProject onChange={(value) => setProjectId(value)} />
          // ) : (
          `All Leads`
          // )
        }
        columns={isAdminSrManager ? exportColumns : columns}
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
            {isAdmin && (
              <DownloadExcel
                api={Apis.leads}
                params={params}
                module={"Leads"}
              />
            )}
            {isAdmin && (
              <IconButton
                color="custom"
                title="Delete"
                onClick={handleOpenDelete}
              >
                <Delete />
              </IconButton>
            )}
            {isAdmin && (
              <IconButton
                color="custom"
                title="Change Status"
                onClick={handleOpenStatusChange}
              >
                <AutoMode />
              </IconButton>
            )}
            {isAdmin && (
              <IconButton
                color="custom"
                title="Send to Lead Pool"
                onClick={handleOpenSendToPool}
              >
                <Backup />
              </IconButton>
            )}
            {assignPermission && (
              <IconButton
                sx={{ ml: { xs: "0px", md: 1 } }}
                color="custom"
                onClick={handleClickOpen}
                title="Assign Lead"
              >
                <Assignment />
              </IconButton>
            )}
          </>
        }
        sx={{
          "& .new": {
            backgroundColor: "#b9d5ff91",
            color: "#1a3e72",
          },
          "& .assign": {
            backgroundColor: "#ff943975",
            color: "#1a3e72",
          },
        }}
        getRowClassName={(params) => {
          if (params.row.status === "new") {
            return "new";
          } else if (params.row.status === "assign") {
            return "assign";
          }
        }}
      />

      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete`}
        actionButtonLabel={"Delete"}
        handleConfirm={handleDelete}
        loading={loading}
        handleClose={() => {
          handleClose();
          setOpenDelete(false);
        }}
      />

      <ConfirmDialog
        open={isOpenSendToPoolDialog}
        title={`Are you sure, you want to send to pool`}
        actionButtonLabel={"Send to Lead Pool"}
        handleConfirm={sendBulkLeadToPool}
        loading={loading}
        handleClose={handleCancelSendToPool}
      />
      <BasicDialog open={open} handleClose={handleClose} title={"Assign Lead"}>
        <AssignForm handleClose={handleClose} leads={rowSelectionModel} />
      </BasicDialog>

      {/* status */}
      <BasicDialog
        open={openStatusChange}
        handleClose={() => handleCloseStatusChange()}
        title={"Bulk Lead Status Update"}
      >
        <Box>
          <Typography>Status</Typography>
          <BasicSelect
            name={"selectedStatus"}
            value={bulkStatusChangeData.selectedStatus}
            handleChange={(e) =>
              changeBulkStatusData("selectedStatus", e.target.value)
            }
            items={status}
            size={"small"}
            sx={{ minWidth: "250px" }}
          />
        </Box>

        {bulkStatusChangeData.selectedStatus === "followUp_required" && (
          <Box mt={2}>
            <Typography>Follow Up Time</Typography>
            <DateTimePicker
              name={"followUpTime"}
              value={bulkStatusChangeData.followUpTime}
              onChange={(val) => changeBulkStatusData("followUpTime", val)}
              slotProps={{
                field: {
                  size: "small",
                },
              }}
              sx={{ minWidth: "250px" }}
              minDateTime={dayjs(new Date())}
            />
          </Box>
        )}

        <Box mt={2}>
          <Typography>Comments</Typography>
          <TextField
            name="comments"
            value={bulkStatusChangeData.comments}
            size="small"
            sx={{ minWidth: "250px" }}
            onChange={(e) => changeBulkStatusData("comments", e.target.value)}
            multiline
            rows={2}
          />
        </Box>
        <Box mt={2}>
          <Button
            variant="contained"
            color="custom"
            onClick={submitBulkStatusChange}
          >
            Submit
          </Button>
        </Box>
      </BasicDialog>
    </Box>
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
        <Link to={`/leads/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <Link to={`/leads/addLead?id=${params.row._id}`}>
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
      </Menu>
    </>
  );
};

const AssignForm = ({ leads, handleClose }) => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [srManager, setSrManager] = useState("");
  const [value, setValue] = React.useState("");
  const [inputValue, setInputValue] = React.useState("");
  const { data } = useGetAssignUsersQuery(srManager);

  const handleChange = (e) => {
    setSrManager(e.target.value);
  };

  const filterUsers = (value) => {
    return users
      ?.filter((user) => (user.role === value ? true : false))
      .map((user) => ({ value: user._id, label: user.name }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.put(Apis.leadAssignById, {
        srManager: auth?.role === "sr_manager" ? auth?._id : srManager,
        assign: value.id || srManager,
        leads,
      });

      dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success("Leads Assigned successfully");
      handleClose();
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minWidth: "20rem",
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      {auth?.role === "sup_admin" || auth?.role === "sub_admin" ? (
        <BasicSelect
          label={"Sr Manager"}
          items={filterUsers("sr_manager")}
          name="sr_manager"
          size="small"
          value={srManager}
          handleChange={handleChange}
        />
      ) : null}
      <Autocomplete
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        id="controllable-states-demo"
        options={data?.data || []}
        renderOption={(props, option) => (
          <Box
            component="li"
            sx={{
              display: "flex",
              alignItems: "end",
              justifyContent: "space-between",
            }}
            {...props}
          >
            <Box>{option.label}</Box>
            <Box sx={{ fontSize: "12px", color: "gray", mr: 5 }}>
              ({userTypes[option.role]})
            </Box>
          </Box>
        )}
        isOptionEqualToValue={(option, value) => {
          return value.id === option.id || value.id === "";
        }}
        size="small"
        renderInput={(params) => <TextField {...params} label="Users" />}
      />

      <Button disabled={loading} onClick={handleSubmit}>
        {loading ? <CircularProgress size={24} /> : "Save"}
      </Button>
    </Box>
  );
};

export default LeadList;
