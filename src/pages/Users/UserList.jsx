import { Box, Menu, MenuItem } from "@mui/material";
import React from "react";
import Header from "../../components/User/Header";
import BasicTable from "../../components/BasicTable";
import { useSelector } from "react-redux";
import { userTypes } from "../../utils/menuItems";
import { MoreVert } from "@mui/icons-material";

const UserList = () => {
  const { users } = useSelector((state) => state.users);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const columns = [
    {
      field: "_id",
      headerName: "Id",
      minWidth: 150,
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
      renderCell: (params) => (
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
            <MenuItem onClick={handleClose}>View Detials</MenuItem>
            <MenuItem onClick={handleClose}>Edit</MenuItem>
            <MenuItem onClick={handleClose}>Delete</MenuItem>
          </Menu>
        </>
      ),
      minWidth: 150,
      flex: 1,
    },
  ];

  return (
    <Box>
      <Header />
      <BasicTable columns={columns} rows={users} getRowId={(row) => row._id} />
    </Box>
  );
};

export default UserList;
