import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Delete, MoreVert } from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import { formatDate, updateSearchParams } from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import DownloadExcel from "../../components/DownloadExcel";
import ProjectHeader from "../../components/Project/ProjectHeader";
import {
  projectsList,
  useGetProjectsDataQuery,
} from "../../store/services/project";
import { sourceObj } from "../../utils/menuItems";

const ProjectList = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { type, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [projectType, setProjectType] = useState(
    localStorage.getItem("projectType") || "project"
  );
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 20,
  });
  const checkQuery = type === "project";

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    type: projectType,
    ...(checkQuery && query),
  };
  const { data, isFetching } = useGetProjectsDataQuery(params);

  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";

  useEffect(() => {
    setPaginationModel((model) => ({
      ...model,
      page: searchParams.get("page"),
    }));
  }, [searchParams.get("page")]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setSearch(searchValue);
      // setSearchParams({ page: 0 });
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);

  const handleClickOpen = (project) => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Project");
      return;
    }
    setOpen(true);
  };

  const handleClose = () => {
    setRowSelectionModel([]);
    setOpen(false);
  };

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Project");
      return;
    }
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.deleteProject, {
        ids: rowSelectionModel,
      });
      console.log("data", data);
      setRowSelectionModel([]);
      // dispatch(getProjects());
      dispatch(projectsList.util.invalidateTags(["Projects"]));
      toast.success(data.message);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const columns = [
    {
      field: "projectName",
      headerName: "Project Name",
      minWidth: 120,
      flex: 1,
      valueGetter: (params) =>
        params?.row?.projectName ? params?.row?.projectName : "N/A",
    },
    {
      field: "source",
      headerName: "Source",
      minWidth: 120,
      flex: 1,
      valueGetter: (params) =>
        params?.row?.source ? sourceObj[params?.row?.source] : "N/A",
    },
    {
      field: "pageName",
      headerName: "Page Name",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "creationDate",
      headerName: "Creation Date",
      valueGetter: (params) => {
        const date = params?.row?.createdAt
          ? formatDate(params.row.createdAt)
          : "N/A";
        return date;
      },
      minWidth: 200,
      flex: 1,
    },
    {
      field: "totalLeads",
      headerName: "Total Leads",
      valueGetter: (params) => params?.row?.totalLeads,
      minWidth: 120,
      flex: 1,
    },

    {
      field: "srManager",
      headerName: "Sr. Manager",
      valueGetter: (params) =>
        params?.row?.srManager?.name ? params?.row?.srManager?.name : "N/A",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "totalMember",
      headerName: "Total Members",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "isRoadShow",
      headerName: "Road Show",
      valueGetter: (params) =>
        params?.row?.isRoadShow === true ? "Yes" : "No",
      minWidth: 120,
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

  return (
    <Box>
      <ProjectHeader
        projectType={projectType}
        setProjectType={setProjectType}
      />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
          px: 2,
        }}
      ></Box>

      <ServerTable
        title={`Project Listing`}
        columns={columns}
        rows={data?.data}
        getRowId={(row) => row._id}
        rowCountState={data?.pagination?.totalItem}
        paginationModel={paginationModel}
        setPaginationModel={(newModel) => {
          updateSearchParams(setSearchParams, { page: newModel?.page });
          setPaginationModel(newModel);
        }}
        onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        rowSelectionModel={rowSelectionModel}
        onSearchChange={(v) => setSearchValue(v)}
        loading={isFetching}
        customButtons={
          <>
            {/* {isAdmin && (
              // <DownloadExcel
              // api={Apis.leads}vn
              // params={params}
              // module={"Leads"}
              // />
            // )} */}
            {isAdmin && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
          </>
        }
        sx={{
          "& .new": {
            backgroundColor: "#b9d5ff91",
            color: "#1a3e72",
          },
          "& .assign": {
            backgroundColor: "#ff943975",
            color: "#1a3e72",
          },
        }}
        getRowClassName={(params) => {
          if (params.row.status === "new") {
            return "new";
          } else if (params.row.status === "assign") {
            return "assign";
          }
        }}
      />

      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete`}
        actionButtonLabel={"Delete"}
        handleConfirm={handleDelete}
        loading={loading}
        handleClose={() => {
          handleClose();
          setOpenDelete(false);
        }}
      />
    </Box>
  );
};

const More = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { auth } = useSelector((state) => state.auth);
  const isSupSubAdmin = ["sup_admin", "sub_admin"].includes(auth?.role);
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
        <Link to={`/project/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {console.log("params.row._id:", params.row._id)}
        {isSupSubAdmin && (
          <Link
            to={{
              pathname: "/project/create-project",
              search: `?id=${params.row._id}`,
            }}
          >
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
      </Menu>
    </>
  );
};

export default ProjectList;
