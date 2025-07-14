import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Box, Button, IconButton, Menu, MenuItem } from "@mui/material";
import { Delete, MoreVert } from "@mui/icons-material";
import { useSelector } from "react-redux";
import ConfirmDialog from "../../components/ConfirmDialog";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import {
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../utils/commonMethods";
import ServerTable from "../ServerTable";
import { toast } from "react-toastify";

const AllShift = ({ title }) => {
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
  const [open, setOpen] = useState(false);

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };

  const getInterview = async () => {
    setLoading(true);
    const limit = paginationModel?.pageSize || 20;
    try {
      const { data } = await API_AXIOS.get(`${Apis.getShiftList}`, {
        params: {
          page: paginationModel?.page + 1,
          limit,
          search,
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
    getInterview();
  }, [paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(async () => {
      await getInterview();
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
  //   const handleOpenDelete = () => {
  //     if (rowSelectionModel.length === 0) {
  //       toast.success("Please select at least 1 Interview");
  //       return;
  //     }
  //     setOpenDelete(true);
  //   };

  const handleSingleDelete = (id) => {
    setDeleteId(id);
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    setLoading(true);
    try {
      const { data } = await API_AXIOS.delete(
        `${Apis.deleteShift}/${deleteId}`
      );
      toast.success(data?.message || "Shift deleted successfully.");
      await getInterview();
      setOpenDelete(false);
      setDeleteId(null);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete shift.");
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

  const columns = [
    {
      field: "name",
      headerName: "Shift Name",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "startTime",
      headerName: "Shift Time",
      valueGetter: (params) => {
        const start = params.row?.startTime ?? "";
        const end = params.row?.endTime ?? "";
        return `${start} - ${end}`;
      },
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
          handleSingleDelete={handleSingleDelete}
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
          title="Shift Details"
          columns={columns}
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
          checkboxSelection={false}
          //   customButtons={
          //     <>
          //       {/* {isAdmin && ( */}
          //       <IconButton color="custom" onClick={handleOpenDelete}>
          //         <Delete />
          //       </IconButton>
          //       {/* )} */}
          //     </>
          //   }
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
    </>
  );
};
export default AllShift;

const More = ({ params, handleOpenFile, handleSingleDelete }) => {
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
        <Link to={`/HrManagement/viewDepartment/${params.row._id}`}>
          <MenuItem>View Department</MenuItem>
        </Link>
        <Link to={`/HrManagement/viewEmployees/${params.row._id}`}>
          <MenuItem>View Employees</MenuItem>
        </Link>
        <Link
          to={`/HrManagement/addShift/${params.row._id}`}
          state={{ shift: params.row }}
        >
          <MenuItem>Update</MenuItem>
        </Link>
        <MenuItem
          onClick={() => {
            handleSingleDelete(id);
            handleClose();
          }}
        >
          Delete
        </MenuItem>
      </Menu>
    </>
  );
};
