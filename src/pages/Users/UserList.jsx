import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/User/Header";
import BasicTable from "../../components/BasicTable";
import { useSelector } from "react-redux";
import { userTypes } from "../../utils/menuItems";

const UserList = () => {
  const { users } = useSelector((state) => state.users);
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
      minWidth: 150,
      flex: 1,
    },
  ];

  return (
    <Box>
      <Header />
      {/* table */}
      <BasicTable columns={columns} rows={users} getRowId={(row) => row._id} />
    </Box>
  );
};

export default UserList;
