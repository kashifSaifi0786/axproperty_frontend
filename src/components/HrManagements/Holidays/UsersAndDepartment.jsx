import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { Delete, FileDownload, MoreVert } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useSelector } from "react-redux";
import {
  HrmsStatusInterviewObj,
  interviewStatusColor,
} from "../../../utils/menuItems";
import BasicDialog from "../../BasicDialog";
import ConfirmDialog from "../../../components/ConfirmDialog";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import {
  checkPermission,
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../../utils/commonMethods";
import ServerTable from "../../ServerTable";
import { toast } from "react-toastify";
import EditAssignedHoliday from "./EditAssignedHoliday";
import { useUserPermission } from "../../../hooks/user";

const UsersAndDepartment = () => {
  const { auth } = useSelector((state) => state.auth);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [rowCountState, setRowCountState] = useState(0);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [holidayListType, setHolidayListType] = useState("users"); // departments

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };

  const getHolidayData = async () => {
    setLoading(true);

    const apiEndpoint =
      holidayListType === "users"
        ? Apis.getUsersHoliday
        : Apis.getDepartmentsHoliday;
    try {
      const { data } = await API_AXIOS.get(`${apiEndpoint}`, {
        params: {
          page: paginationModel?.page + 1,
          limit: 10,
        },
      });
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getHolidayData();
  }, [paginationModel?.page, holidayListType]);

  useEffect(() => {
    const myTimeout = setTimeout(async () => {
      await getHolidayData();
    }, 1000);
    return () => {
      clearTimeout(myTimeout);
    };
  }, [search]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setSearch(searchValue);
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Interview");
      return;
    }
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.deleteInterviewByIds, {
        candidateIds: rowSelectionModel,
      });
      setRowSelectionModel([]);
      await getHolidayData();
      toast.success(data.message || "Interview(s) deleted successfully.");
      setOpenDelete(false);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to delete interviews."
      );
    }
    setLoading(false);
  };

  const [openUploadFile, setOpenUploadFile] = useState(false);
  const [_id, setId] = useState(null);

  const handleOpenFile = (id) => {
    setId(id);
    setOpenUploadFile(true);
  };

  const handleCloseFile = () => {
    setId(null);
    setOpenUploadFile(false);
  };

  const userColumns = [
    {
      field: "name",
      headerName: "User Name",
      minWidth: 200,
      flex: 1,
    },
    {
      field: "role",
      headerName: "User Role",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "empCode",
      headerName: "Employee Code",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "excludedHolidaysCount",
      headerName: "Excluded Holidays",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "customHolidaysCount",
      headerName: "Custom Holidays",
      minWidth: 150,
      flex: 1,
    },

    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => (
        <More
          params={params}
          handleOpenFile={handleOpenFile}
          handleOpenDelete={handleOpenDelete}
          holidayListType="users"
        />
      ),
      sortable: false,
      minWidth: 50,
      flex: 1,
    },
  ];

  const departmentColumns = [
    {
      field: "name",
      headerName: "Department Name",
      minWidth: 250,
      flex: 1,
    },
    {
      field: "departmentHead",
      headerName: "Department Head",
      minWidth: 250,
      flex: 1,
      valueGetter: (params) => {
        return params.row?.departmentHead?.name || "";
      },
    },

    {
      field: "excludedHolidaysCount",
      headerName: "Excluded Holidays",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "customHolidaysCount",
      headerName: "Custom Holidays",
      minWidth: 150,
      flex: 1,
    },

    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => (
        <More
          params={params}
          handleOpenFile={handleOpenFile}
          handleOpenDelete={handleOpenDelete}
          holidayListType="departments"
        />
      ),
      sortable: false,
      minWidth: 50,
      flex: 1,
    },
  ];

  return (
    <>
      <Box
        sx={{
          marginTop: "2rem",
        }}
      >
        <ServerTable
          title="Holidays"
          columns={holidayListType == "users" ? userColumns : departmentColumns}
          rows={rows}
          getRowId={(row) => row._id}
          rowCountState={rowCountState} // since it's static
          paginationModel={paginationModel}
          setPaginationModel={(newModel) => {
            updateSearchParams(setSearchParams, { page: newModel.page });
            setPaginationModel(newModel);
          }}
          onRowSelectionModelChange={(newRowSelectionModel) => {
            setRowSelectionModel(newRowSelectionModel);
          }}
          rowSelectionModel={rowSelectionModel}
          onSearchChange={(v) => setSearchValue(v)}
          loading={loading}
          showSearchBar={false}
          enableRowSelection={false}
          customButtons={
            <HolidayListSwitcher
              value={holidayListType}
              onChange={(val) => setHolidayListType(val)}
              emptyRow={() => setRows([])}
            />
          }
        />
      </Box>

      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete?`}
        actionButtonLabel={"Delete"}
        handleConfirm={handleDelete}
        handleClose={() => setOpenDelete(false)}
        loading={loading}
      />

      <BasicDialog
        open={openUploadFile}
        handleClose={handleCloseFile}
        // title={"Reschedule Time"}
      >
        <EditAssignedHoliday
          id={_id}
          holidayListType={holidayListType}
          refetch={getHolidayData}
          open={openUploadFile}
          handleClose={handleCloseFile}
        />
      </BasicDialog>
    </>
  );
};
export default UsersAndDepartment;

const More = ({
  params,
  handleOpenFile,
  handleOpenDelete,
  holidayListType,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const redirectLink =
    holidayListType === "users"
      ? `/HrManagement/holidays/user-details/${params.row._id}`
      : `/HrManagement/holidays/department-details/${params.row._id}`;
  const id = params?.row?._id;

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
        {checkPermission(perm, "PublicHolidays", "viewDetails", auth?.role) && (
          <Link to={redirectLink}>
            <MenuItem>View Holiday</MenuItem>
          </Link>
        )}

        {checkPermission(perm, "PublicHolidays", "edit", auth?.role) && (
          <MenuItem onClick={() => handleOpenFile(id)}>Edit Holiday</MenuItem>
        )}

        {/* <Link to={`/HrManagement/postInterview?candidateId=${id}`}>
          <MenuItem>Delete Holiday</MenuItem>
        </Link> */}
      </Menu>
    </>
  );
};

const HolidayListSwitcher = ({ value, onChange, emptyRow }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSelect = (option) => {
    setAnchorEl(null);
    emptyRow();
    onChange(option);
  };

  return (
    <Box>
      <Button
        variant="outlined"
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{
          textTransform: "none",
          minWidth: 180,
          display: "flex",
          color: "black",
          borderColor: "#ccc",
          alignItems: "center",
          justifyContent: "space-between",
          paddingRight: 1.5,
          paddingLeft: 1.5,
        }}
      >
        {value === "users" ? "Users" : "Departments"}
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        <MenuItem
          selected={value === "users"}
          onClick={() => handleSelect("users")}
        >
          Users
        </MenuItem>
        <MenuItem
          selected={value === "departments"}
          onClick={() => handleSelect("departments")}
        >
          Departments
        </MenuItem>
      </Menu>
    </Box>
  );
};
