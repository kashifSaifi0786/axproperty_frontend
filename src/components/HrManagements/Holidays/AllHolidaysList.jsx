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
import dayjs from "dayjs";
import EditHoliday from "./EditHoliday";
import { useUserPermission } from "../../../hooks/user";

const AllHolidaysList = () => {
  const { auth } = useSelector((state) => state.auth);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [rowCountState, setRowCountState] = useState(0);
  const [search, setSearch] = useState("");
  const [openUploadFile, setOpenUploadFile] = useState(false);
  const [_id, setId] = useState(null);

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };

  const getHolidayData = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getHolidays}`, {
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
  }, [paginationModel?.page]);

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

  const handleOpenDelete = (id) => {
    setDeleteId(id);
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.delete(
        `${Apis.getHolidays}/${deleteId}`
      );
      await getHolidayData();
      toast.success(data.message || "Holiday deleted successfully.");
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete holiday.");
    }
    setLoading(false);
  };

  const handleOpenFile = (id) => {
    setId(id);
    setOpenUploadFile(true);
  };

  const handleCloseFile = () => {
    setId(null);
    setOpenUploadFile(false);
  };

  const columns = [
    {
      field: "name",
      headerName: "Holiday Name",
      minWidth: 300,
      flex: 1,
    },

    {
      field: "startDate",
      headerName: "Start Date",
      valueGetter: (params) => dayjs(params.row.startDate).format("DD/MM/YYYY"),
      minWidth: 100,
      flex: 1,
    },
    {
      field: "endDate",
      headerName: "End Date",
      valueGetter: (params) => dayjs(params.row.endDate).format("DD/MM/YYYY"),
      minWidth: 100,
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
        />
      ),
      sortable: false,
      minWidth: 100,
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
          title="Holiday Details"
          columns={columns}
          rows={rows}
          getRowId={(row) => row._id}
          rowCountState={rowCountState} // since it's static
          paginationModel={paginationModel}
          setPaginationModel={(newModel) => {
            updateSearchParams(setSearchParams, { page: newModel.page });
            setPaginationModel(newModel);
          }}
          // onRowSelectionModelChange={(newRowSelectionModel) => {
          //   setRowSelectionModel(newRowSelectionModel);
          // }}
          // rowSelectionModel={rowSelectionModel}
          onSearchChange={(v) => setSearchValue(v)}
          loading={loading}
          showSearchBar={false}
          enableRowSelection={false}
          // customButtons={}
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
        b
        open={openUploadFile}
        handleClose={handleCloseFile}
        // title={"Reschedule Time"}
      >
        <EditHoliday
          id={_id}
          handleClose={handleCloseFile}
          refetch={getHolidayData}
        />
      </BasicDialog>
    </>
  );
};
export default AllHolidaysList;

const More = ({ params, handleOpenFile, handleOpenDelete }) => {
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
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
          <Link to={`/HrManagement/holidays/details/${params.row._id}`}>
            <MenuItem>View Holiday</MenuItem>
          </Link>
        )}

        {/* <Link to={`/HrManagement/holidayDetails/${params.row._id}`}>
          <MenuItem>Edit Holiday</MenuItem>
        </Link> */}
        {checkPermission(perm, "PublicHolidays", "edit", auth?.role) && (
          <MenuItem onClick={() => handleOpenFile(id)}>Edit Holiday</MenuItem>
        )}

        {checkPermission(perm, "PublicHolidays", "delete", auth?.role) && (
          <MenuItem onClick={() => handleOpenDelete(id)}>
            Delete Holiday
          </MenuItem>
        )}
      </Menu>
    </>
  );
};
