import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { leadsApi } from "../../store/services/leads";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import ServerTable from "../../components/ServerTable";
import { updateSearchParams } from "../../utils/commonMethods";
import DownloadExcel from "../../components/DownloadExcel";
import { Delete, MoreVert } from "@mui/icons-material";
import ConfirmDialog from "../../components/ConfirmDialog";
import PaymentHeader from "../../components/Payment/PaymentHeader";

const PaymentList = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { type, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [leadType, setLeadType] = useState(
    localStorage.getItem("paymentsType") || "payment"
  );
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 20,
  });
  const checkQuery = type === "payment";

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    type: leadType,
    ...(checkQuery && query),
  };

  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";
  const isAdminSrManager = isAdmin || auth?.role === "sr_manager";
  const adminToManager = isAdminSrManager || auth?.role === "manager";
  const dummyData = [
    {
      id: 1,
      name: "Agent A",
      totalBooking: 50,
      openBookings: 20,
      closedBookings: 30,
      totalIncentive: 1000,
      paidIncentive: 800,
      unpaidIncentive: 200,
      status: "Active",
    },
    {
      id: 2,
      name: "Agent B",
      totalBooking: 40,
      openBookings: 15,
      closedBookings: 25,
      totalIncentive: 900,
      paidIncentive: 700,
      unpaidIncentive: 200,
      status: "Inactive",
    },
    {
      id: 3,
      name: "Agent C",
      totalBooking: 60,
      openBookings: 30,
      closedBookings: 30,
      totalIncentive: 1100,
      paidIncentive: 900,
      unpaidIncentive: 200,
      status: "Active",
    },
    {
      id: 4,
      name: "Agent D",
      totalBooking: 70,
      openBookings: 40,
      closedBookings: 30,
      totalIncentive: 1200,
      paidIncentive: 1000,
      unpaidIncentive: 200,
      status: "Active",
    },
    {
      id: 5,
      name: "Agent E",
      totalBooking: 80,
      openBookings: 50,
      closedBookings: 30,
      totalIncentive: 1300,
      paidIncentive: 1000,
      unpaidIncentive: 300,
      status: "Inactive",
    },
    {
      id: 6,
      name: "Agent F",
      totalBooking: 90,
      openBookings: 40,
      closedBookings: 50,
      totalIncentive: 1400,
      paidIncentive: 1100,
      unpaidIncentive: 300,
      status: "Active",
    },
    {
      id: 7,
      name: "Agent G",
      totalBooking: 30,
      openBookings: 10,
      closedBookings: 20,
      totalIncentive: 700,
      paidIncentive: 500,
      unpaidIncentive: 200,
      status: "Inactive",
    },
    {
      id: 8,
      name: "Agent H",
      totalBooking: 20,
      openBookings: 5,
      closedBookings: 15,
      totalIncentive: 600,
      paidIncentive: 400,
      unpaidIncentive: 200,
      status: "Active",
    },
    {
      id: 9,
      name: "Agent I",
      totalBooking: 10,
      openBookings: 2,
      closedBookings: 8,
      totalIncentive: 300,
      paidIncentive: 200,
      unpaidIncentive: 100,
      status: "Inactive",
    },
    {
      id: 10,
      name: "Agent J",
      totalBooking: 15,
      openBookings: 5,
      closedBookings: 10,
      totalIncentive: 500,
      paidIncentive: 300,
      unpaidIncentive: 200,
      status: "Active",
    },
  ];

  // const handleClickOpen = (lead) => {
  //   if (rowSelectionModel.length === 0) {
  //     toast.success("Please select at least 1 Payment");
  //     return;
  //   }
  //   setOpen(true);
  // };

  const handleClose = () => {
    setRowSelectionModel([]);
    setOpen(false);
  };

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Payment");
      return;
    }
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        Apis.deleteLeadsByIds,
        rowSelectionModel
      );
      setRowSelectionModel([]);
      // dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const columns = [
    {
      field: "name",
      headerName: "Agent Name",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "totalBooking",
      headerName: "Total Booking",
      valueGetter: (params) => params.row.totalBooking,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "openBookings",
      headerName: "Open Bookings",
      valueGetter: (params) => params.row.openBookings,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "closedBookings",
      headerName: "Closed Bookings",
      valueGetter: (params) => params.row.closedBookings,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "totalIncentive",
      headerName: "Total Incentive",
      valueGetter: (params) => params.row.totalIncentive,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "paidIncentive",
      headerName: "Paid Incentive",
      valueGetter: (params) => params.row.paidIncentive,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "unpaidIncentive",
      headerName: "Unpaid Incentive",
      valueGetter: (params) => params.row.unpaidIncentive,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) => params.row.status,
      minWidth: 100,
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
      {/* <ProjectHeader leadType={leadType} setLeadType={setLeadType} /> */}
      <PaymentHeader leadType={leadType} setLeadType={setLeadType} />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
          px: 2,
        }}
      ></Box>

      <ServerTable
        title={`All Payments`}
        columns={columns}
        rows={dummyData}
        getRowId={(row) => row.id}
        // rowCountState={data?.pagination?.totalItem}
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
        customButtons={
          <>
            {isAdmin && (
              <DownloadExcel
                api={Apis.leads}
                params={params}
                module={"Leads"}
              />
            )}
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
        // handleConfirm={handleDelete}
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
  const { auth } = useSelector((state) => state.auth);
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
        <Link to={`/payment/payment-details`}>
          <MenuItem>View Details</MenuItem>
          {console.log(params.row._id)}
        </Link>
      </Menu>
    </>
  );
};

export default PaymentList;
