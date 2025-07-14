import React, { useState, useEffect } from "react";
// import { Typography } from "@mui/material";
import HrBasicTable from "./HrBasicTable";
import { Link } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
// import { formatDate } from "../../utils/commonMethods";
// import { HrmsStatusObj } from "../../utils/menuItems";
// import { statusColor } from "../../utils/menuItems";
import { columns } from "../../pages/HRMS/Leaves/AllLeaveList";
import { Button, Menu } from "@mui/material";
import { FileDownload } from "@mui/icons-material";
import ExportLeaves from "./Leaves/ExportLeaves";
import { isAdminSrmanager } from "../../utils/menuItems";
import { useSelector } from "react-redux";
import { checkPermission } from "../../utils/commonMethods";
import { useUserPermission } from "../../hooks/user";

const AllLeaveList = ({ title }) => {
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [search, setSearch] = useState("");

  const getLeave = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.hrmsLeave}`, {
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
    getLeave();
  }, [paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(async () => {
      await getLeave();
    }, 1000);
    return () => {
      clearTimeout(myTimeout);
    };
  }, [search]);

  const handleSearch = (v) => {
    setSearch(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <HrBasicTable
      style={{ marginTop: "2rem !important" }}
      columns={columns}
      rows={rows}
      showDateFilter={false}
      title={title}
      getRowId={(row) => row._id}
      rowCountState={rowCountState}
      paginationModel={paginationModel}
      setPaginationModel={setPaginationModel}
      handleSearchChange={(v) => handleSearch(v)}
      loading={loading}
      exportHide
      customButtons={
        checkPermission(perm, "Leaves", "exportLeaves", auth?.role) && (
          <Export search={search} />
        )
      }
    />
  );
};
export default AllLeaveList;

const Export = ({ search }) => {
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
        <ExportLeaves search={search} handleClose={handleClose} />
      </Menu>
    </>
  );
};
const More = (params) => {
  return (
    <>
      <Link
        to={`/HrManagement/leaveDetails/${params.row._id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
