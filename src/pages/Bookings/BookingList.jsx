import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useState, useMemo, useEffect } from "react";
import Header from "../../components/Booking/Header";
import ConfirmDialog from "../../components/ConfirmDialog";
import {
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../utils/commonMethods";
import { useDispatch, useSelector } from "react-redux";
import { Delete, MoreVert } from "@mui/icons-material";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import {
  bookingEntryStatusObj,
  businessStatus,
  isAdmin,
  paymentStatusObj,
  userTypes,
} from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import UploadCaseFile from "../../components/Booking/UploadCaseFile";
import * as XLSX from "xlsx";
import {
  bookingsApi,
  useGetBookingDataQuery,
} from "../../store/services/booking";
import ServerTable from "../../components/ServerTable";
import { useGetDashboardBookingQuery } from "../../store/services/bookingDashboard";
import DownloadExcel from "../../components/DownloadExcel";

const BookingsList = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { auth } = useSelector((state) => state.auth);
  const { developers } = useSelector((state) => state.developers);
  const { users } = useSelector((state) => state.users);
  const { type, query } = useSelector((state) => state.query);
  const [openDelete, setOpenDelete] = useState(false);
  const [openUploadFile, setOpenUploadFile] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const { refetch: dashBookRefetch } = useGetDashboardBookingQuery();
  const [bookingType, setBookingType] = useState(
    localStorage.getItem("bookingType") || ""
  );

  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 20,
  });

  const checkQuery = type === "booking";
  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    businessStatus: bookingType,
    ...(checkQuery && query),
  };

  const { data, isFetching } = useGetBookingDataQuery(params);
  console.log("dataStatus", data);
  const isSupSubadminSrMan =
    auth?.role === "sup_admin" ||
    auth?.role === "sub_admin" ||
    auth?.role === "sr_manager";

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

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        Apis.deleteBookingsById,
        rowSelectionModel
      );
      setRowSelectionModel([]);
      dispatch(bookingsApi.util.invalidateTags(["Bookings"]));
      dashBookRefetch();
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const developerObj = useMemo(() => {
    let obj = {};
    developers?.forEach((item) => (obj[item._id] = item.name));
    return obj;
  }, [developers]);

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select atleast 1 Booking");
      return;
    }
    setOpenDelete(true);
  };

  const handleOpenFile = (id) => {
    setBookingId(id);
    setOpenUploadFile(true);
  };
  const handleCloseFile = () => {
    setBookingId("");
    setOpenUploadFile(false);
  };

  const exportColumns = [
    {
      field: "date",
      headerName: "Booking Date",
      valueGetter: (params) => `  ${formatDate(params.row.date)}`,
      minWidth: 170,
      flex: 1,
    },
    // {
    //   field: "typeOfProperty",
    //   headerName: "Type of Property",
    //   valueGetter: (params) => params.row.typeOfProperty,
    //   minWidth: 150,
    //   flex: 1,
    // },
    {
      field: "agentCommissions",
      headerName: "Agents",
      valueGetter: (params) => {
        const agents = params.row.agents;
        let text = "";
        agents?.forEach((agent) => {
          const agentName = users?.find(
            (user) => user._id === agent?._id
          )?.name;
          const commissionPerc = agent?.commissionPerc ?? 0;
          text += `${agentName}: ${commissionPerc} %\n`;
        });
        return text;
      },
      minWidth: 150,
    },
    {
      field: "developer",
      headerName: "Developer",
      valueGetter: (params) =>
        params.row.developer?.name ?? developerObj[params.row.developer],
      minWidth: 150,
      flex: 1,
    },
    {
      field: "projectName",
      headerName: "Project Name",
      renderCell: (params) => (
        <Link to={`/bookings/${params.row._id}`}>{params.row.projectName}</Link>
      ),
      minWidth: 150,
      flex: 1,
    },
    {
      field: "ownership",
      headerName: "Ownership",
      minWidth: 150,
      flex: 1,
      renderCell: (params) => {
        const details = params.row.ownerShipDetails;

        if (!details || !Array.isArray(details) || details?.length === 0) {
          return "N/A";
        }
        let tooltipText = "";
        details.forEach((item) => {
          tooltipText += `Client Name: ${item?.clientName}<br>`;
          tooltipText += `Client Email: ${item?.clientEmail}<br>`;
          tooltipText += `Client Mobile: ${item?.clientMobile}<br><br>`;
        });
        const displayText = details
          .map((d) => d?.clientName)
          .filter(Boolean)
          .join(", ");

        return (
          <Tooltip
            title={<div dangerouslySetInnerHTML={{ __html: tooltipText }} />}
          >
            <Typography
              noWrap
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {displayText}
            </Typography>
          </Tooltip>
        );
      },
    },

    {
      field: "leadMobile",
      headerName: "Lead Mobile No.",
      valueGetter: (params) => params?.row?.lead?.clientMobile,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "leadSource",
      headerName: "Lead Source",
      valueGetter: (params) => params?.row?.lead?.name,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "businessStatus",
      headerName: "Business Status",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) =>
        businessStatus.find(
          (item) => item.value === params?.row?.businessStatus
        )?.label,
    },
    // {
    //   field: "self",
    //   headerName: "Self(Yes/No)",
    //   minWidth: 150,
    //   flex: 1,
    // },
    {
      field: "self",
      headerName: "Self",
      valueGetter: (params) => (params?.row?.lead?.self ? "Yes" : "No"),
      minWidth: 150,
      flex: 1,
    },
    {
      field: "inputStatus",
      headerName: "Entry Status",
      valueGetter: (params) => bookingEntryStatusObj[params.row.inputStatus],
      minWidth: 150,
      flex: 1,
    },
    {
      field: "paymentStatus",
      headerName: "Payment Status",
      valueGetter: (params) => paymentStatusObj[params.row.paymentStatus],
      minWidth: 150,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => (
        <More {...params} handleOpenFile={handleOpenFile} />
      ),
      sortable: false,
      minWidth: 80,
      flex: 1,
    },
    // {
    //   field: "areaSQFT",
    //   headerName: "Area SQFT",
    //   minWidth: 100,
    //   flex: 1,
    // },

    // {
    //   field: "token",
    //   headerName: "Token",
    //   valueGetter: (params) => (params.row.token ? "Paid" : "UnPaid"),
    //   minWidth: 100,
    //   flex: 1,
    // },
    // {
    //   field: "paymentMode",
    //   headerName: "Mode of Payment",
    //   valueGetter: (params) => paymentModeObj[params.row.paymentMode],
    //   minWidth: 100,
    //   flex: 1,
    // },
    // {
    //   field: "bookingAmount",
    //   headerName: "Booking Amount",
    //   minWidth: 100,
    //   flex: 1,
    // },

    // {
    //   field: "commission",
    //   headerName: "Total Commission",
    //   minWidth: 100,
    //   flex: 1,
    // },

    // {
    //   field: "updatedAt",
    //   headerName: "Last Update",
    //   valueGetter: (params) =>
    //     `${formatTime(params.row.updatedAt)} ${formatDate(
    //       params.row.updatedAt
    //     )}`,
    //   minWidth: 170,
    //   flex: 1,
    // },
  ];

  return (
    <Box>
      <Header bookingType={bookingType} setBookingType={setBookingType} />
      <ServerTable
        title={`All Bookings`}
        columns={exportColumns}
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
            {isAdmin.includes(auth?.role) && (
              <DownloadExcel
                api={Apis.booking}
                params={params}
                module={"Bookings"}
              />
            )}
            {auth?.role === "sup_admin" && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
          </>
        }
      />

      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete`}
        actionButtonLabel={"Delete"}
        handleConfirm={handleDelete}
        handleClose={() => setOpenDelete(false)}
        loading={loading}
      />

      <BasicDialog
        open={openUploadFile}
        handleClose={handleCloseFile}
        title={"Update Case"}
      >
        <UploadCaseFile id={bookingId} handleClose={handleCloseFile} />
      </BasicDialog>
    </Box>
  );
};

const More = (params) => {
  console.log("paramsdata", params);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const { auth } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const isSupAdmin = auth?.role === "sup_admin";
  const isSubSrmanagerCreatedby =
    auth?.role === "sub_admin" ||
    auth?.role === "sr_manager" ||
    params.row.createdBy === auth?._id;

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleNavigate = () => {
    navigate("/invoice/add-invoice", {
      state: { row: params?.row },
    });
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
        <Link to={`/bookings/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {(isSupAdmin ||
          (isSubSrmanagerCreatedby && params.row.status !== "approved")) && (
          <Link to={`/bookings/addBooking?type=booking&id=${params.row._id}`}>
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
        {(isSupAdmin || isSubSrmanagerCreatedby) && (
          <MenuItem onClick={() => params.handleOpenFile(params.row._id)}>
            Update Case
          </MenuItem>
        )}
        {console.log("booking", params.row)}
        {auth?.role === "sup_admin" && params?.row?.status === "approved" && (
          // <Link to="/invoice/add-invoice" state={{ row: params.row }}>
          <MenuItem onClick={handleNavigate}>Create Invoice</MenuItem>
          // </Link>
          // <MenuItem>Create Invoice</MenuItem>
          // </Link>
        )}
        <Link
          to={`/referral/add-referral?type=client_loyality&id=${params.row._id}`}
        >
          <MenuItem>Pay Client Loyality</MenuItem>
        </Link>
        <Link
          to={`/referral/add-referral?type=booking_referral&id=${params.row._id}`}
        >
          <MenuItem>Pay Booking Refferal</MenuItem>
        </Link>
      </Menu>
    </>
  );
};

export default BookingsList;
