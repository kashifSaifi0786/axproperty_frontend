import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Card } from "../../../components/HrManagements/Card";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Progreessbar } from "../../../components/HrManagements/ProgressBar";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { Menu } from "@mui/material";
import { DataArray, MoreVert } from "@mui/icons-material";
import { MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { userTypes } from "../../../utils/menuItems";

const columns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 200,
    flex: 1,
  },
  {
    field: "customId",
    headerName: "ID",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "email",
    headerName: "Email Address",

    minWidth: 100,
    flex: 1,
  },

  {
    field: "mobile",
    headerName: "Mobile No.",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "role",
    headerName: "Role",
    valueGetter: (params) => userTypes[params.row.role],
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    renderCell: (params) => {
      const status = params.row.status || "";
      return (
        <Typography
          color={
            status === "new"
              ? "#FFE500"
              : status === "approved"
              ? "#4ABC04"
              : status === "rejected"
              ? "#FF0000"
              : status === "expired"
              ? "#7E0404"
              :status === "pending"
              ? "#0095FF"
              : "#64b5f6"
          }
        >
         
        
          {status}
        </Typography>
      );
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 50,
    flex: 1,
  },
];

export const User = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);

  const handleAddUser = () => {
    navigate("/HrManagement/addUser");
  };

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsUser}?page=${paginationModel?.page + 1}`
        );
        setRows(data?.data);
        setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setLoading(false);
    };

    getUsers();
  }, [paginationModel?.page]);

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <CommonHeader title={"Welcome Jason Porter!"} style={{ padding: 2 }}>
          <CustomBottom onClick={handleAddUser} style={{ width: "12%" }}>
            Add User
          </CustomBottom>
        </CommonHeader>
        <Box sx={{ width: "100%", marginTop: "1rem", p: 2 }}>
          <Grid container rowSpacing={2} columnSpacing={4}>
            <Grid item xs={12} sm={6} md={6}>
              <CustomBox style={{ border: "none" }}>
                <Box>
                  <Typography>Total Employees</Typography>
                  <Progreessbar />
                </Box>
              </CustomBox>
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card employeeNum={"150"} type={"Total Employees"} />
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card employeeNum={"09"} type={"Employees on Leave"} />
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card employeeNum={"09"} type={"Employees Absent"} />
            </Grid>
          </Grid>
        </Box>
        <HrBasicTable
          columns={columns}
          rows={rows}
          showDateFilter={false}
          title="Employees"
          getRowId={(row) => row._id}
          rowCountState={rowCountState}
          paginationModel={paginationModel}
          setPaginationModel={setPaginationModel}
          loading={loading}
        />
      </Box>
    </>
  );
};

const More = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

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
        <Link to={`/HrManagement/userDetails/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
};
