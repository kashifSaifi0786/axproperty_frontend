import React from "react";
import { Box, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Grid } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Progreessbar } from "../../../components/HrManagements/ProgressBar";
import { Card } from "../../../components/HrManagements/Card";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { MoreVert } from "@mui/icons-material";
import { Menu } from "@mui/material";
import { Link } from "react-router-dom";
import { MenuItem } from "@mui/material";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { useNavigate } from "react-router-dom";

const columns = [
  {
    field: "employees_name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "manager_name",
    headerName: "Manager Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "applied_date",
    headerName: "Applied Date",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "remarks",
    headerName: "Remarks",
    minWidth: 250,
    flex: 1,
  },

  {
    field: "leave_days",
    headerName: "Leave Days",
    minWidth: 50,
    flex: 1,
  },

  {
    field: "status",
    headerName: "Status",
    minWidth: 50,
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

const rows = [
  {
    id: 1,
    employees_name: "employees01",
    manager_name: "manager01",
    applied_date: "01/032024",
    remarks: "it is a long established fa...",
    leave_days: "03",
    status: "Approved",
    action: "View",
  },
  {
    id: 2,
    employees_name: "employees01",
    manager_name: "manager01",
    applied_date: "01/032024",
    remarks: "it is a long established fa...",
    leave_days: "03",
    status: "Approved",
    action: "View",
  },
  {
    id: 3,
    employees_name: "employees01",
    manager_name: "manager01",
    applied_date: "01/032024",
    remarks: "it is a long established fa...",
    leave_days: "03",
    status: "Approved",
    action: "View",
  },
  {
    id: 4,
    employees_name: "employees01",
    manager_name: "manager01",
    applied_date: "01/032024",
    remarks: "it is a long established fa...",
    leave_days: "03",
    status: "Approved",
    action: "View",
  },
];

export const AllLeaveList = () => {
    const navigate = useNavigate();

   const handleLeaveApply = ()=> {
        navigate("/HrManagement/addLeave")
   } 
  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <CommonHeader title={"Welcome Jason Porter!"} style={{ padding: 2 }} />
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
      <CustomBox style={{ border: "1px solid #463812", marginTop: "1rem" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
          >
            Apply for Leave
          </Typography>
          <CustomBottom style={{ width: "18%" }} onClick={handleLeaveApply}>Apply Leave</CustomBottom>
        </Box>
      </CustomBox>
      <HrBasicTable
        style={{marginTop: "2rem !important"}}
        columns={columns}
        rows={rows}
        showDateFilter={false}
        title="Leave"
        getRowId={(row) => row.id}
      />
    </Box>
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
      <Link style={{ textDecoration: "none", color: "#FFC857" }}>View</Link>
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
