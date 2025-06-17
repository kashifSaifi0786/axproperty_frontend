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
} from "../../utils/menuItems";
import RescheduleInterview from "./Interview/RescheduleInterview";
import BasicDialog from "../BasicDialog";
import ConfirmDialog from "../../components/ConfirmDialog";
import ExportInterview from "./Interview/ExportInterview";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import {
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../utils/commonMethods";
import ServerTable from "../ServerTable";
import { toast } from "react-toastify";

const AllInterviewList = ({ title }) => {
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
    try {
      const { data } = await API_AXIOS.get(`${Apis.hrmsInterview}`, {
        params: {
          page: paginationModel?.page + 1,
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
  const handleClose = () => {
    setRowSelectionModel([]);
    setOpen(false);
  };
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
      console.log("Delete success:", data);
      setRowSelectionModel([]);
      await getInterview();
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

  const handleDeleteConfirm = () => {
    setLoading(true);
    setRows((prev) => prev.filter((row) => row._id !== deleteId));
    setLoading(false);
    setOpenDelete(false);
    setDeleteId(null);
  };

  const handleSearchChange = (v) => {
    setSearch(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  const columns = [
    {
      field: "name",
      headerName: "Candidate Name",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email Address",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "interviewDatetime",
      headerName: "Date & Time",
      valueGetter: (params) =>
        `${formatDate(params.row.interview.interviewDatetime)} ${formatTime(
          params.row.interview.interviewDatetime
        )} `,
      minWidth: 100,
      flex: 1,
    },
    {
      field: "mobile",
      headerName: "Mobile No.",
      // valueGetter: (params) => userTypes[params?.row?.mobile],
      minWidth: 100,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      renderCell: (params) => {
        let status = params?.row?.interview?.status || "";
        return (
          <Typography color={interviewStatusColor[status]}>
            {HrmsStatusInterviewObj[status]}
          </Typography>
        );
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
          title="Interviews"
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
          customButtons={
            <>
              <Export search={search} />
              {/* {isAdmin && ( */}
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
              {/* )} */}
            </>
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
        <RescheduleInterview
          id={_id}
          handleClose={handleCloseFile}
          refetch={getInterview}
        />
      </BasicDialog>
    </>
  );
};
export default AllInterviewList;

const Export = ({ search }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const params = {
    page: "all",
    search,
  };

  return (
    <>
      <Button size="small" onClick={handleClick} startIcon={<FileDownload />}>
        Export
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <ExportInterview
          search={search}
          handleClose={handleClose}
          api={Apis.hrmsInterview}
          params={params}
          module={"Interview"}
        />
      </Menu>
    </>
  );
};
const More = ({ params, handleOpenFile, handleOpenDelete }) => {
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
        <Link to={`/HrManagement/interviewDetail/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        <MenuItem onClick={() => handleOpenFile(id)}>Reschedule</MenuItem>
        <Link to={`/HrManagement/postInterview?candidateId=${id}`}>
          <MenuItem>Post Interviews</MenuItem>
        </Link>
      </Menu>
    </>
  );
};
