import React, { useCallback, useState } from "react";
import { Box, Menu, MenuItem } from "@mui/material";
import HrBasicTable from "../../../../components/HrManagements/HrBasicTable";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import {
  departmentApi,
  useGetDepartmentDataQuery,
} from "../../../../store/services/department";
import { shiftObj } from "../../../../utils/menuItems";
import { useDispatch, useSelector } from "react-redux";
import { useUserPermission } from "../../../../hooks/user";
import { MoreVert } from "@mui/icons-material";
import { checkPermission } from "../../../../utils/commonMethods";
import { Link } from "react-router-dom";
import ConfirmDialog from "../../../../components/ConfirmDialog";
import { API_AXIOS } from "../../../../http/interceptor";
import { toast } from "react-toastify";
import Apis from "../../../../utils/apis";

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
    renderCell: (params) => <More params={params} />,
    sortable: false,
    minWidth: 100,
    flex: 1,
  },
];

const Departments = () => {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [search, setSearch] = useState("");

  const { data, isFetching } = useGetDepartmentDataQuery({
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
        loading={isFetching}
        exportHide
      />
    </Box>
  );
};

const More = ({ params }) => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const [openDelete, setOpenDelete] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDelete = useCallback(async (id) => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.delete(`${Apis.departments}/${id}`);

      toast.success(data.message);
      setOpenDelete(false);
      handleClose();
      dispatch(departmentApi.util.invalidateTags(["Departments"]));
    } catch (err) {
      toast.error(err?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  }, []);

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
        {/* {checkPermission(perm, "Users", "viewUserDetails", auth?.role) && ( */}
        <Link to={`/HrManagement/payroll/department/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {/* )} */}
        {checkPermission(perm, "department", "viewEmployees", auth?.role) && (
          <Link
            to={`/HrManagement/payroll/department/employeesByDepartment?id=${params.row._id}`}
          >
            <MenuItem>View Employees</MenuItem>
          </Link>
        )}

        {checkPermission(perm, "department", "viewDetails", auth?.role) && (
          <Link
            to={`/HrManagement/payroll/department/addDepartment?id=${params.row._id}`}
          >
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
        {checkPermission(perm, "department", "delete", auth?.role) && (
          <MenuItem onClick={() => setOpenDelete(true)}>Delete</MenuItem>
        )}
      </Menu>

      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete?`}
        actionButtonLabel={"Delete"}
        handleConfirm={() => handleDelete(params.row._id)}
        handleClose={() => setOpenDelete(false)}
        loading={loading}
      />
    </>
  );
};

export default Departments;
