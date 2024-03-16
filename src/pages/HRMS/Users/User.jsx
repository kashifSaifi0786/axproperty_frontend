import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Card } from "../../../components/HrManagements/Card";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Progreessbar } from "../../../components/HrManagements/ProgressBar";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import {Menu} from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import {MenuItem} from "@mui/material";
import { Link } from "react-router-dom";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { useNavigate } from "react-router-dom";

const columns = [
  {
    field: "employees_name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "id",
    headerName: "ID",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "sr_Manager",
    headerName: "Sr.Manager",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "email_Address",
    headerName: "Email Address",

    minWidth: 100,
    flex: 1,
  },

  {
    field: "mobile_Number",
    headerName: "Mobile No.",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "role",
    headerName: "Role",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    minWidth: 100,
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

const rows = [
  {
    employees_name:  "employees01",
    id: "01",
    sr_Manager: "abhishek",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    role: "Manager",
    status: "new",
    action: "View",
  },
  {
    employees_name:  "employees01",
    id: "02",
    sr_Manager: "abhishek",
    email_Address: "sam@xyz.com",
    mobile_Number: "+44 7300912119",
    role: "Manager",
    status: "new",
    action: "View",
  },
  
 

];



export const User = () => {
    const navigate = useNavigate()

  const handleAddUser = ()=>{
      navigate("/HrManagement/addUser")
  }

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <CommonHeader title={"Welcome Jason Porter!"} style={{ padding: 2 }}>
          <CustomBottom onClick={handleAddUser} style={{width: "12%"}}>Add User</CustomBottom>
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
          getRowId={(row) => row.id}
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
        <Link to="">
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
};
