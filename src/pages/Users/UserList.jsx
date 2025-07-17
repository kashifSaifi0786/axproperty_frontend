import { Box, Menu, MenuItem } from "@mui/material";
import React, { useState } from "react";
import Header from "../../components/User/Header";
import BasicTable from "../../components/BasicTable";
import { userTypes } from "../../utils/menuItems";
import { getUsers } from "../../store/reducers/user";
import { useDispatch, useSelector } from "react-redux";
import ConfirmDialog from "../../components/ConfirmDialog";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { MoreVert } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { checkPermission } from "../../utils/commonMethods";
import { useUserPermission } from "../../hooks/user";

const UserList = () => {
  const { users } = useSelector((state) => state.users);

  const columns = [
    {
      field: "customId",
      headerName: "Id",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "name",
      headerName: "User Name",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "role",
      headerName: "Role",
      valueGetter: (params) => userTypes[params.row.role] || params.row.role,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      minWidth: 150,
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
        title={"Users"}
        columns={columns}
        rows={users}
        getRowId={(row) => row._id}
      />
    </Box>
  );
};

const More = (params) => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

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
      const { data } = await API_AXIOS.delete(`${Apis.users}/${id}`);
      toast.success(data);
      closeDialog();
      handleClose();
      dispatch(getUsers());
    } catch (err) {
      toast.error(err?.response?.data);
    }
  };

  if (auth?.role !== "sup_admin" && auth?.role !== "sub_admin") {
    return null;
  }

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
        {checkPermission(perm, "Users", "delete", auth?.role) && (
          <MenuItem onClick={openDeleteDialog}>Delete</MenuItem>
        )}

        {checkPermission(perm, "Users", "edit", auth?.role) && (
          <MenuItem>
            <Link to={`/users/addUser?id=${params.row?._id}`}>Edit</Link>
          </MenuItem>
        )}
      </Menu>
      <ConfirmDialog
        open={openDialog}
        title={`Are you sure, you want to delete ${params.row.email}`}
        actionButtonLabel={"Delete"}
        handleConfirm={() => handleDelete(params.row._id)}
        handleClose={closeDialog}
      />
    </>
  );
};

export default UserList;
