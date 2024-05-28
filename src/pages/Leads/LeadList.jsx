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
import { Link } from "react-router-dom";
import BasicSelect from "../../components/BasicSelect";
import BasicDialog from "../../components/BasicDialog";
import { API_AXIOS } from "../../http/interceptor";
import { getLeads } from "../../store/reducers/lead";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import { WhatsApp } from "@mui/icons-material";
import { leadTypeObj, statusObj, userTypes } from "../../utils/menuItems";
import { checkInTeam, formatDate, formatTime } from "../../utils/commonMethods";
import { getAdvanceSearch } from "../../store/reducers/queryData";
import { useGetLeadsDataQuery } from "../../store/services/leads";
import ServerTable from "../../components/ServerTable";

// const socket = io("http://localhost:5000/");

const LeadList = () => {
  const dispatch = useDispatch();
  const { leads } = useSelector((state) => state.leads);

{/* RTK Query */}
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const { data, isLoading, refetch } = useGetLeadsDataQuery({
    paginationModel: { page: paginationModel?.page },
  });


  const { teams } = useSelector((state) => state.teams);
  const { auth } = useSelector((state) => state.auth);
  const { advanceSearch } = useSelector((state) => state.advanceSearch);
  const { type, exist, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";
  const isAdminSrManager = isAdmin || auth?.role === "sr_manager";
  const adminToManager = isAdminSrManager || auth?.role === "manager";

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

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        Apis.deleteLeadsByIds,
        rowSelectionModel
      );
      setRowSelectionModel([]);
      if (exist && type === "lead") {
        dispatch(
          getAdvanceSearch({ apiEndpoint: Apis.filterLeads, values: query })
        );
      }
      dispatch(getLeads());
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const columns = [
    {
      field: "name",
      headerName: "Source",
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
  ];

  const advanceSearchLeads = useMemo(() => {
    if (exist === true && type === "lead") {
      return advanceSearch;
    } else {
      return leads;
    }
  }, [advanceSearch, leads, exist, type]);

  //console.log("rtqLeadListData", data);
  

  useEffect(() => {
   refetch();
    if (data && data.pagination && data.pagination.totalItem) {
      setRowCountState(data.pagination.totalItem);
    }
  }, [data?.pagination]);

 
 
  

  return (
    <Box>
      <Header />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
          px: 2,
        }}
      >
        {/* {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <IconButton color="custom" onClick={() => setOpenDelete(true)}>
            <Delete />
          </IconButton>
        )}
        <IconButton sx={{ ml: 1 }} color="custom" onClick={handleClickOpen}>
          <Assignment />
        </IconButton> */}
      </Box>

      <ServerTable
        title={"All Leads"}
        columns={isAdminSrManager ? exportColumns : columns}
        //rows={advanceSearchLeads}
        rows={data?.data}
        getRowId={(row) => row._id}
        rowCountState={rowCountState}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        loading={isLoading}
        customButtons={
          <>
            {isAdmin && (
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
            )}
          </>
        }
        onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        rowSelectionModel={rowSelectionModel}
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
  const { exist, type, query } = useSelector((state) => state.query);
  const { users } = useSelector((state) => state.users);
  const { teams } = useSelector((state) => state.teams);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [srManager, setSrManager] = useState("");
  const [value, setValue] = React.useState("");
  const [inputValue, setInputValue] = React.useState("");

  const handleChange = (e) => {
    console.log(e.target.value);
    setSrManager(e.target.value);
  };

  const filterUsersAuto = useCallback(
    (value, type) => {
      if (auth?.role === "sup_admin" || auth?.role === "sub_admin") {
        let ids = [];
        const filteredTeam = teams?.filter(
          (team) => team.srManager?._id === srManager
        );
        filteredTeam?.forEach((team) => {
          ids.push(team.manager?._id);
          ids.push(team.teamLead?._id);
          ids.push(team.assistantManager?._id);

          team.agents?.forEach((agent) => ids.push(agent?._id));
        });

        return users
          ?.filter((user) => ids.includes(user._id))
          .map((user) => ({
            id: user?._id,
            label: user?.name,
            role: user?.role,
          }));
      } else {
        // } else if (auth?.role === "sr_manager") {
        let allUsers_Team = [];
        teams?.forEach((team) => {
          team.agents?.forEach((agent) => {
            allUsers_Team.push({
              _id: agent._id,
              name: agent.name,
              role: agent.role,
            });
          });

          if (team?.srManager) {
            allUsers_Team.push({
              _id: team.srManager._id,
              name: team.srManager.name,
              role: team.srManager.role,
            });
          }

          if (team?.assistantManager) {
            allUsers_Team.push({
              _id: team.assistantManager._id,
              name: team.assistantManager.name,
              role: team.assistantManager.role,
            });
          }

          if (team?.teamLead) {
            allUsers_Team.push({
              _id: team.teamLead._id,
              name: team.teamLead.name,
              role: team.teamLead.role,
            });
          }

          if (team?.manager && auth?._id !== team?.manager?._id) {
            allUsers_Team.push({
              _id: team.manager._id,
              name: team.manager.name,
              role: team.manager.role,
            });
          }
        });
        const filteredUsers = allUsers_Team
          ?.filter((user) =>
            type === "add"
              ? user?.role === value
              : user?.role !== value
              ? { _id: user?._id, value: user?.name }
              : null
          )
          .map((user) => ({
            id: user?._id,
            label: user?.name,
            role: user?.role,
          }));
        return filteredUsers;
      }
    },

    [users, auth, teams, srManager]
  );
  // const filterUsersAuto = (value, type) => {
  //   return users
  //     ?.filter((user) =>
  //       type === "add"
  //         ? user?.role === value
  //         : user?.role !== value
  //         ? { _id: user?._id, value: user?.name }
  //         : null
  //     )
  //     .map((user) => ({ id: user?._id, label: user?.name, role: user?.role }));
  // };

  const filterUsers = (value) => {
    return users
      ?.filter((user) =>
        user.role === value ? { _id: user._id, value: user.name } : null
      )
      .map((user) => ({ value: user._id, label: user.name }));
  };

  const handleSubmit = async () => {
    console.log({
      srManager,
      assign: value?.id || srManager,
      data: leads,
    });
    setLoading(true);
    try {
      const { data } = await API_AXIOS.put(Apis.leadAssignById, {
        srManager: auth?.role === "sr_manager" ? auth?._id : srManager,
        assign: value.id || srManager,
        leads,
      });

      if (exist && type === "lead") {
        dispatch(
          getAdvanceSearch({ apiEndpoint: Apis.filterLeads, values: query })
        );
      }

      dispatch(getLeads());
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
        options={filterUsersAuto("sr_manager") || []}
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
