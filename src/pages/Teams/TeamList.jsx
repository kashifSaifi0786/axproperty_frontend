import { Box, Menu, MenuItem, Typography } from "@mui/material";
import React, { useState } from "react";
import Header from "../../components/User/Header";
import BasicTable from "../../components/BasicTable";
import { useDispatch, useSelector } from "react-redux";
import { MoreVert } from "@mui/icons-material";
import { Link } from "react-router-dom";
import ConfirmDialog from "../../components/ConfirmDialog";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { getTeams } from "../../store/reducers/team";

const TeamList = () => {
  const { teams } = useSelector((state) => state.teams);

  const columns = [
    {
      field: "name",
      headerName: "Name",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "srManager",
      headerName: "Sr. Manager",
      valueGetter: (params) => params.row.srManager?.name,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "manager",
      headerName: "Manager",
      valueGetter: (params) => params.row.manager?.name,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "assistantManager",
      headerName: "Assistant Manager",
      valueGetter: (params) => params.row.assistantManager?.name,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "teamLead",
      headerName: "Team Lead",
      valueGetter: (params) => params.row.teamLead?.name,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "agents",
      headerName: "Agents",
      valueGetter: (params) => {
        let text = "";
        const agents = params.row.agents || [];
        agents.forEach((ag) => {
          text += `${ag.name}\n`;
        });

        return text;
      },
      // renderCell: (params) => <ViewAgentsName {...params} />,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => <More {...params} />,
      minWidth: 150,
      flex: 1,
    },
  ];
  return (
    <Box>
      <Header />
      <BasicTable
        title={"Teams"}
        columns={columns}
        rows={teams}
        getRowId={(row) => row._id}
      />
    </Box>
  );
};

const More = (params) => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const [openDialog, setOpenDialog] = useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const openDeleteDialog = () => {
    setOpenDialog(true);
  };

  const closeDialog = () => {
    setOpenDialog(false);
  };

  const handleDelete = async (id) => {
    try {
      await API_AXIOS.delete(`${Apis.team}/${id}`);
      toast.success("Team deleted successfully");
      closeDialog();
      handleClose();
      dispatch(getTeams());
    } catch (err) {
      toast.error(err?.response?.message || err);
    }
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
        {/* Have to implement feature later */}
        {/* <Link to={`/users/teams/${params.row._id}`}>
          <MenuItem>View Detials</MenuItem>
        </Link> */}
        {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <Link to={`/users/addTeam?id=${params.row._id}`}>
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
        {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <MenuItem onClick={openDeleteDialog}>Delete</MenuItem>
        )}
      </Menu>
      <ConfirmDialog
        open={openDialog}
        title={`Are you sure, you want to delete ${params.row.name}`}
        actionButtonLabel={"Delete"}
        handleConfirm={() => handleDelete(params.row._id)}
        handleClose={closeDialog}
      />
    </>
  );
};

const ViewAgentsName = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleViewAgent = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Box sx={{ cursor: "pointer", display: "flex", gap: 1 }}>
        <p>{params.row.agents.length}</p>
        <Box
          onClick={handleViewAgent}
          sx={{ borderBottom: "1.4px dotted black" }}
        >
          {" "}
          View
        </Box>
      </Box>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <Box sx={{ padding: "1rem" }}>
          {params?.formattedValue?.map((agent, index) => {
            return (
              <Box key={agent?._id} sx={{ display: "flex", gap: 1 }}>
                <Typography sx={{ fontSize: "1rem" }}>{index + 1}.</Typography>
                <Typography sx={{ fontSize: "1rem", fontWeight: 500 }}>
                  {" "}
                  {agent?.name}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Menu>
    </>
  );
};

export default TeamList;
