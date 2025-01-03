import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
} from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import BasicTable from "../../components/BasicTable";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/Lead/Header";
import { Assignment, Delete, MoreVert } from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import BasicSelect from "../../components/BasicSelect";
import BasicDialog from "../../components/BasicDialog";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import { WhatsApp } from "@mui/icons-material";
import {
  isAdminSrmanager,
  leadTypeObj,
  statusObj,
  userTypes,
} from "../../utils/menuItems";
import {
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import { leadsApi, useGetLeadsDataQuery } from "../../store/services/leads";
import { useGetAssignUsersQuery } from "../../store/services/assigningUsers";
import DownloadExcel from "../../components/DownloadExcel";
import SelectProject from "../Projects/SelectProject";
import {
  useGetLeadPoolDataQuery,
  useGetLeadPoolListDataQuery,
} from "../../store/services/leadPool";

const LeadPoolList = () => {
  const dispatch = useDispatch();
  const { leads } = useSelector((state) => state.leads);
  const { teams } = useSelector((state) => state.teams);
  const { auth } = useSelector((state) => state.auth);
  const { type, exist, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [openClaimed, setOpenClaimed] = useState(false);
  const [leadType, setLeadType] = useState(
    localStorage.getItem("leadType") || "lead"
  );

  console.log("auth", auth);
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
  const isLeadPool = searchParams.get("lead-pool");
  const [projectId, setProjectId] = useState("");
  console.log("projectId", projectId);
  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    type: leadType,
    ...(isLeadPool && projectId && { projectId }),
    ...(checkQuery && query),
  };
  const { data, isFetching } = useGetLeadPoolDataQuery(params);

  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";
  const isAdminSrManager = isAdmin || auth?.role === "sr_manager";
  const adminToManager = isAdminSrManager || auth?.role === "manager";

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
      toast.success("Please select at least 1 Lead Pool");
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
      toast.success("Please select at least 1 Lead Pool");
      return;
    }
    setOpenDelete(true);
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

  const handleClaimed = async (id) => {
    // await console.log("first", ids);
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(`${Apis.leadPoolClaim}/${id}`);
      // setRowSelectionModel([]);
      dispatch(leadsApi.util.invalidateTags(["LeadPool"]));
      toast.success(data?.message);
      setOpenClaimed(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const handleRedirect = (e, role, projectId) => {
    if (!isAdminSrmanager.includes(role)) {
      e.preventDefault(); // Prevent navigation if the role is not correct
    }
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
          {/* <Link to={`/leads/${params.row._id}`}>{params.row.clientName}</Link> */}
          <Link
            to={`/leads/${params.row._id}`}
            onClick={(e) => handleRedirect(e, auth?.role, params.row._id)}
          >
            {params.row.clientName}
          </Link>
        </Tooltip>
      ),
      minWidth: 200,
      flex: 1,
    },
    // {
    //   field: "clientMobile",
    //   headerName: "Client Mobile",
    //   valueGetter: (params) =>
    //     params.row.clientMobile ? params.row.clientMobile : "Restricted",
    //   minWidth: 120,
    //   flex: 1,
    // },

    // {
    //   field: "clientEmail",
    //   headerName: "Client Email",
    //   valueGetter: (params) =>
    //     params.row.clientEmail ? params.row.clientEmail : "Restricted",
    //   minWidth: 120,
    //   flex: 1,
    // },
    {
      field: "type",
      headerName: "Type",
      valueGetter: (params) => leadTypeObj[params.row.type],
      minWidth: 120,
      flex: 1,
    },
    // {
    //   field: "whatsapp",
    //   headerName: "Whatsapp Link",
    //   renderCell: (params) =>
    //     params.row.whatsapp ? (
    //       <Box
    //         sx={{
    //           width: "100%",
    //           display: "flex",
    //           alignItems: "center",
    //           justifyContent: "center",
    //         }}
    //       >
    //         <Link target="_blank" to={params.row.whatsapp}>
    //           <WhatsApp sx={{ color: "#25d366", cursor: "pointer" }} />
    //         </Link>
    //       </Box>
    //     ) : (
    //       <Box>Restricted</Box>
    //     ),
    //   minWidth: 120,
    //   flex: 1,
    // },

    {
      field: "claim",
      headerName: "Claim",
      //   valueGetter: (params) => (params.row.self ? "yes" : "No"),
      renderCell: (params) => (
        <Box>
          <Button
            onClick={() => {
              setOpenClaimed(true);
              setProjectId(params?.row?._id);
            }}
            variant="outlined"
          >
            Claim
          </Button>
        </Box>
      ),
      minWidth: 120,
      flex: 1,
    },
    // {
    //   field: "action",
    //   headerName: "Action",
    //   renderCell: (params) => <More {...params} />,
    //   sortable: false,
    //   minWidth: 80,
    //   flex: 1,
    // },
  ];

  const exportColumns = [
    ...columns,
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
    // {
    //   field: "srManager",
    //   headerName: "Team",
    //   minWidth: 120,
    //   valueGetter: (params) => {
    //     const assign = params.row.assign;
    //     const team = checkInTeam(teams, assign);

    //     return `Sr Manager: ${team?.srManager?.name}\n Manager: ${team?.manager?.name}\n Team Lead: ${team?.teamLead?.name}`;
    //   },
    //   flex: 1,
    // },
    // {
    //   field: "comments",
    //   headerName: "Comments",
    //   valueGetter: (params) => params?.row?.comments,
    //   minWidth: 170,
    //   flex: 1,
    // },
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
        title={"Leadpool List"}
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
            {/* {isAdmin && (
              <DownloadExcel
                api={Apis.leads}
                params={params}
                module={"Leads"}
              />
            )} */}
            {/* {isAdmin && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
            {adminToManager && (
              <IconButton
                sx={{ ml: { xs: "0px", md: 1 } }}
                color="custom"
                onClick={handleClickOpen}
              >
                <Assignment />
              </IconButton>
            )} */}
          </>
        }
        // sx={{
        //   "& .new": {
        //     backgroundColor: "#b9d5ff91",
        //     color: "#1a3e72",
        //   },
        //   "& .assign": {
        //     backgroundColor: "#ff943975",
        //     color: "#1a3e72",
        //   },
        // }}
        // getRowClassName={(params) => {
        //   if (params.row.status === "new") {
        //     return "new";
        //   } else if (params.row.status === "assign") {
        //     return "assign";
        //   }
        // }}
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
        open={openClaimed}
        title={`Are you sure, you want to claim`}
        actionButtonLabel={"Confirm"}
        handleConfirm={() => handleClaimed(projectId)}
        loading={loading}
        handleClose={() => {
          handleClose();
          setOpenClaimed(false);
        }}
      />
      <BasicDialog open={open} handleClose={handleClose} title={"Assign Lead"}>
        <AssignForm handleClose={handleClose} leads={rowSelectionModel} />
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

export default LeadPoolList;
