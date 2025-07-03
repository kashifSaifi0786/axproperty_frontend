import React, { useState } from "react";
import { Box, Menu, MenuItem } from "@mui/material";
import HrBasicTable from "../../../../components/HrManagements/HrBasicTable";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import { useGetDepartmentDataQuery } from "../../../../store/services/department";
import { shiftObj } from "../../../../utils/menuItems";
import { MoreVert } from "@mui/icons-material";
import { Link } from "react-router-dom";

const columns = [
  {
    field: "name",
    headerName: "Department Name",
    minWidth: 150,

    flex: 1,
  },
  {
    field: "departmentHead",
    headerName: "Department Head",
    minWidth: 150,
    valueGetter: ({ row }) => {
      let { name, lastName } = row?.departmentHead;
      return `${name} ${lastName || ""}`;
    },

    flex: 1,
  },
  {
    field: "employeeCount",
    headerName: "No. of Employees",
    minWidth: 150,

    flex: 1,
  },
  {
    field: "shiftType",
    headerName: "Shift Type",
    minWidth: 150,
    valueGetter: ({ row }) => shiftObj[row?.shift?.type],
    flex: 1,
  },
  {
    field: "shiftTime",
    headerName: "Shift Time",
    minWidth: 150,
    valueGetter: ({ row }) => {
      let { shift } = row;
      if (shift?.type === "normal") {
        let { detail = {} } = shift;
        return `${detail.startTime}-${detail.endTime}`;
      } else {
        return `${shift.startTime}-${shift.endTime}`;
      }
    },
    flex: 1,
  },
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 100,
    flex: 1,
  },
];

const Departments = () => {
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [search, setSearch] = useState("");

  const { data, isFetching } = useGetDepartmentDataQuery({
    // page: parseInt(searchParams.get("page")) + 1 || 1,
    page: paginationModel.page,
    limit: paginationModel.pageSize,
    search,
  });

  const handleSearch = (v) => {
    setSearch(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <Box sx={{ width: "100%" }}>
      <DepartmentHeader />

      <HrBasicTable
        style={{ marginTop: "2rem !important" }}
        columns={columns}
        rows={data?.data || []}
        showDateFilter={false}
        title={"Department List"}
        getRowId={(row) => row._id}
        rowCountState={data?.pagination?.totalIttem}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        handleSearchChange={(v) => handleSearch(v)}
        loading={loading || isFetching}
        exportHide
      />
    </Box>
  );
};
const More = React.memo((params) => {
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
        <Link to={`/HrManagement/payroll/department/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
});

export default Departments;
