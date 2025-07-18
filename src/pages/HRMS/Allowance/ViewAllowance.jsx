import React, { useState, useEffect } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { Delete, MoreVert } from "@mui/icons-material";
import { useSelector } from "react-redux";
import Apis from "../../../utils/apis";
import {
  checkPermission,
  formatDate,
  updateSearchParams,
} from "../../../utils/commonMethods";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../../http/interceptor";
import ServerTable from "../../../components/ServerTable";
import ConfirmDialog from "../../../components/ConfirmDialog";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import { useUserPermission } from "../../../hooks/user";

const ViewAllowance = ({ title }) => {
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const navigate = useNavigate();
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
  const { id: groupId } = useParams();

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };
  const handleScheduleInterview = () => {
    navigate("/HrManagement/addAllowance");
  };
  const handleAddAllowance = () => {
    navigate("/HrManagement/addGroup");
  };

  const getInterview = async () => {
    if (!groupId) return; // exit if groupId is not present

    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(Apis.getViewAllowanceList, {
        params: { groupId },
      });
      setRows(data?.data || []);
      setRowCountState(data?.data?.length || 0);
    } catch (error) {
      console.error("Error fetching group allowances:", error);
      toast.error("Failed to load allowances");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getInterview();
  }, [paginationModel?.page, groupId]);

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
        `${Apis.deleteExtraAllowance}/${deleteId}`
      );
      toast.success(data?.message);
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
      field: "group",
      headerName: "Group Name",
      valueGetter: (params) => params.row.group?.name || " ",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "user",
      headerName: "User Name",
      valueGetter: (params) => params.row.user?.name || " ",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "amount",
      headerName: "Amount",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "date",
      headerName: "Date",
      valueGetter: (params) => `${formatDate(params?.row?.date)} `,
      minWidth: 100,
      flex: 1,
    },
    {
      field: "remarks",
      headerName: "Remark",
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
      <Box sx={{ width: "100%" }}>
        <Box
          sx={{
            display: "flex",
            "@media(max-width: 600px)": {
              justifyContent: "center",
            },
          }}
        >
          <Typography
            sx={{
              color: "#222B45",
              fontSize: "1.5rem",
              fontWeight: 600,
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <UserLable />
          </Typography>
        </Box>
        <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
            >
              Extra Allowance
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              {checkPermission(perm, "Allowence", "add", auth?.role) && (
                <CustomBottom
                  //   style={{ width: "18%" }}
                  onClick={handleScheduleInterview}
                >
                  Add Allowance
                </CustomBottom>
              )}
              {checkPermission(perm, "Allowence", "addGroup", auth?.role) && (
                <CustomBottom
                  //   style={{ width: "18%" }}
                  onClick={handleAddAllowance}
                >
                  Add Group
                </CustomBottom>
              )}
            </Box>
          </Box>
        </CustomBox>
        <Box
          sx={{
            marginTop: "2rem",
          }}
        >
          <ServerTable
            title="View Allowances"
            columns={columns}
            rows={rows}
            getRowId={(row) => row._id}
            rowCountState={rowCountState}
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
          />
        </Box>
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
export default ViewAllowance;

const More = ({ params, handleOpenFile, handleSingleDelete }) => {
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
        {checkPermission(perm, "Allowence", "edit", auth?.role) && (
          <Link
            to={`/HrManagement/addAllowance/${params.row._id}`}
            state={{ shift: params.row }}
          >
            <MenuItem>Update</MenuItem>
          </Link>
        )}

        {checkPermission(perm, "Allowence", "delete", auth?.role) && (
          <MenuItem
            onClick={() => {
              handleSingleDelete(id);
              handleClose();
            }}
          >
            Delete
          </MenuItem>
        )}
      </Menu>
    </>
  );
};
