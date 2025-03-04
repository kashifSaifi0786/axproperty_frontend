import { Box, Button, IconButton, Menu, MenuItem } from "@mui/material";
import React, { useState, useMemo, useEffect } from "react";
import Header from "../../components/Booking/Header";
import BasicTable from "../../components/BasicTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import {
  checkInTeam,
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
  leadTypeObj,
  meetingStatus,
  paymentModeObj,
  paymentStatusObj,
  statusObj,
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

// const developerObj = {};

// developers.forEach((item) => {
//   developerObj[item.value] = item.label;
// });

const BookingsList = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { auth } = useSelector((state) => state.auth);
  // const { bookings } = useSelector((state) => state.bookings);
  const { developers } = useSelector((state) => state.developers);
  // const { leads } = useSelector((state) => state.leads);
  // const { teams } = useSelector((state) => state.teams);
  const { users } = useSelector((state) => state.users);
  // const { advanceSearch } = useSelector((state) => state.advanceSearch);
  const { type, query } = useSelector((state) => state.query);
  const [openDelete, setOpenDelete] = useState(false);
  const [openUploadFile, setOpenUploadFile] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const { refetch: dashBookRefetch } = useGetDashboardBookingQuery();

  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 20,
  });

  const checkQuery = type === "booking";
  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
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

  // const getData = async () => {
  //   try {
  //     const { data } = await API_AXIOS.get(Apis.booking, {
  //       params: {
  //         user: ["user1"],
  //       },
  //     });
  //   } catch (error) {}
  // };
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

  // const columns = [
  //   {
  //     field: "projectName",
  //     headerName: "Project Name",
  //     renderCell: (params) => (
  //       <Link to={`/bookings/${params.row._id}`}>{params.row.projectName}</Link>
  //     ),
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "unit",
  //     headerName: "Unit Number",
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "areaSQFT",
  //     headerName: "Area SQFT",
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "createdAt",
  //     headerName: "Registration Date",
  //     valueGetter: (params) =>
  //       `${formatTime(params.row.createdAt)} ${formatDate(
  //         params.row.createdAt
  //       )}`,
  //     minWidth: 170,
  //     flex: 1,
  //   },
  //   {
  //     field: "token",
  //     headerName: "Token",
  //     valueGetter: (params) => (params.row.token ? "Paid" : "UnPaid"),
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "paymentMode",
  //     headerName: "Mode of Payment",
  //     valueGetter: (params) => paymentModeObj[params.row.paymentMode],
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "bookingAmount",
  //     headerName: "Booking Amount",
  //     minWidth: 100,
  //     flex: 1,
  //   },

  //   {
  //     field: "commission",
  //     headerName: "Total Commission",
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "status",
  //     headerName: "Status",
  //     minWidth: 100,
  //     flex: 1,
  //   },
  //   {
  //     field: "action",
  //     headerName: "Action",
  //     renderCell: (params) => (
  //       <More {...params} handleOpenFile={handleOpenFile} />
  //     ),
  //     sortable: false,
  //     minWidth: 80,
  //     flex: 1,
  //   },
  //   {
  //     field: "updatedAt",
  //     headerName: "Last Update",
  //     valueGetter: (params) =>
  //       `${formatTime(params.row.updatedAt)} ${formatDate(
  //         params.row.updatedAt
  //       )}`,
  //     minWidth: 170,
  //     flex: 1,
  //   },
  // ];

  const columns = [
    {
      field: "createdAt",
      headerName: "Registration Date",
      valueGetter: (params) =>
        `${formatTime(params.row.createdAt)} ${formatDate(
          params.row.createdAt
        )}`,
      minWidth: 170,
      flex: 1,
    },
    {
      field: "createdBy",
      headerName: "Created By",
      valueGetter: (params) => {
        const user = users.find((user) => user._id === params.row.createdBy);
        return user ? `${user.name} (${userTypes[user.role]})` : "";
      },
      minWidth: 150,
      flex: 1,
    },
    {
      field: "developer",
      headerName: "Developer",
      valueGetter: (params) => developerObj[params.row.developer],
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
      field: "unit",
      headerName: "Unit Number",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "leadInfo",
      headerName: "Lead Information",
      valueGetter: (params) => params?.row?.lead?.clientName,
      //   {
      //   const lead = params.row.lead || {};

      //   let text = "";
      //   text += `Source: ${lead?.name}\n`;
      //   text += `Client Name: ${lead?.clientName}\n`;
      //   text += `Client Email: ${lead?.clientEmail}\n`;
      //   text += `Client Mobile: ${lead?.clientMobile}\n`;
      //   text += `Type: ${leadTypeObj[lead?.type]}\n`;
      //   text += `Comments: ${lead?.comments}\n`;
      //   text += `Status: ${statusObj[lead?.status]}\n`;
      //   text += `Status Info: ${lead?.statusInfo}\n`;

      //   return text;
      // },,
      minWidth: 150,
      flex: 1,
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
    {
      field: "self",
      headerName: "Self(Yes/No)",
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

  const exportColumns = [
    ...columns,
    // {
    //   field: "leadInfo",
    //   headerName: "Lead Information",
    //   valueGetter: (params) => {
    //     const lead = params.row.lead || {};

    //     let text = "";
    //     text += `Source: ${lead?.name}\n`;
    //     text += `Client Name: ${lead?.clientName}\n`;
    //     text += `Client Email: ${lead?.clientEmail}\n`;
    //     text += `Client Mobile: ${lead?.clientMobile}\n`;
    //     text += `Type: ${leadTypeObj[lead?.type]}\n`;
    //     text += `Comments: ${lead?.comments}\n`;
    //     text += `Status: ${statusObj[lead?.status]}\n`;
    //     text += `Status Info: ${lead?.statusInfo}\n`;

    //     return text;
    //   },
    //   minWidth: 150,
    //   flex: 1,
    // },
    // {
    //   field: "followUps",
    //   headerName: "Follow Ups",
    //   valueGetter: (params) => {
    //     const meetings = params.row.meeting?.meetings || [];
    //     let text = "";
    //     meetings?.forEach((meet, index) => {
    //       text = text + `Meeting ${index + 1}\n\n`;
    //       text =
    //         text +
    //         `Date: ${formatDate(meet?.scheduleDate)}, ${formatTime(
    //           meet?.scheduleDate
    //         )}\n`;
    //       text = text + "Location: " + meet.location + "\n";
    //       text = text + "Remarks: " + meet.remarks + "\n";
    //       text = text + "Status: " + meetingStatus[meet?.status] + "\n\n";
    //     });

    //     return text;
    //   },
    //   minWidth: 120,
    //   flex: 1,
    // },

    // {
    //   field: "relationshipManager",
    //   headerName: "Relationship Manager",
    //   minWidth: 150,
    //   flex: 1,
    // },
    // {
    //   field: "total",
    //   headerName: "Total Price",
    //   minWidth: 150,
    //   flex: 1,
    // },
    // {
    //   field: "propertyDetails",
    //   headerName: "Booking Details",
    //   minWidth: 150,
    //   flex: 1,
    // },
    // {
    //   field: "inputStatus",
    //   headerName: "Entry Status",
    //   valueGetter: (params) => bookingEntryStatusObj[params.row.inputStatus],
    //   minWidth: 150,
    //   flex: 1,
    // },
    // {
    //   field: "remarks",
    //   headerName: "Remarks",
    //   minWidth: 150,
    //   flex: 1,
    // },

    // {
    //   field: "paymentPlan",
    //   headerName: "Payment Plan",
    //   minWidth: 150,
    //   flex: 1,
    // },

    // {
    //   field: "agentCommissions",
    //   headerName: "Agents and Commissions",
    //   valueGetter: (params) => {
    //     const agents = params.row.agents;
    //     let text = "";
    //     agents?.forEach((agent) => {
    //       text += `${users?.find((user) => user._id === agent?._id)?.name}: ${
    //         agent?.commission
    //       }\n`;
    //     });
    //     return text;
    //   },
    //   minWidth: 150,
    //   flex: 1,
    // },
  ];

  // const advanceSearchBooking = useMemo(() => {
  //   if (exist === true && type === "booking") {
  //     return advanceSearch;
  //   } else {
  //     return bookings;
  //   }
  // }, [advanceSearch, bookings, exist, type]);

  // const modifiedExportData = useMemo(() => {
  //   let data = bookings?.map((item) => {
  //     const createdBy = item.createdBy;
  //     const team = checkInTeam(teams, { _id: createdBy });
  //     const user = users?.find((user) => user._id === item.createdBy);
  //     const lead = leads?.find((lead) => lead._id === item.lead) || {};
  //     // let developerName =
  //     //   developers?.find((dev) => dev._id === item?.developer)?.name || "N/A";

  //     //calculating slab %, slab % after discount;
  //     let clientLoyalty = item.clientLoyalty ?? 0;
  //     let brokerReferral = item?.brokerReferral ?? 0;
  //     let netRevenue = item.commission - clientLoyalty - brokerReferral;
  //     let netRevenueAfterDis = (netRevenue / item.total) * 100;

  //     return {
  //       "Closure Status": bookingEntryStatusObj[item.inputStatus],
  //       "Date of Closure / Booking Date": `${formatTime(
  //         item.createdAt
  //       )} ${formatDate(item.createdAt)}`,
  //       "PNL / Managers": team?.manager?.name,
  //       AM: team?.assistantManager?.name,
  //       "Team Leaders": team?.teamLead?.name,
  //       Agent: user?.name,
  //       RM: item.relationshipManager,
  //       "Name of Customer": lead.clientName,
  //       "Date of Birth": formatDate(item.dateOfBirth),
  //       "Passport No": item.passportNumber,
  //       Developer: developerObj[item.developer],
  //       "Project Name": item.projectName,
  //       "Payment Plan": item.paymentPlan,
  //       "Type Of Property": item.typeOfProperty,
  //       "Unit No": item.unit,
  //       "Super Area": item.areaSQFT,
  //       "Value of Property": item.total,
  //       "Slab %": item.commissionPerc,
  //       "Client Loyalty": item.clientLoyalty,
  //       "Broker Referral": item.brokerReferral,
  //       // Slab % after discount
  //       "Slab % ( after discount)": netRevenueAfterDis,
  //       "Gross Revenue": item.commission,
  //       "Net Revenue": netRevenue,
  //       "Booking Status / Remarks": item.remarks,
  //       "Mode of Payment": paymentModeObj[item.paymentMode],
  //       "Email ID": lead.clientEmail,
  //       "Contact Details": lead.clientMobile,
  //       "Source of Closure": leadTypeObj[lead.type],
  //       Address: item.address,
  //     };
  //   });
  //   return data;
  // }, [bookings, teams, users, developers, leads]);

  // const handleExport = () => {
  //   const ws = XLSX.utils.json_to_sheet(modifiedExportData);
  //   const csvData = XLSX.utils.sheet_to_csv(ws);
  //   const blob = new Blob([csvData], { type: "text/csv" });

  //   // Create download link
  //   const downloadLink = document.createElement("a");
  //   downloadLink.href = URL.createObjectURL(blob);
  //   downloadLink.download = `download.csv`;

  //   // Append the link to the body
  //   document.body.appendChild(downloadLink);

  //   // Trigger the download
  //   downloadLink.click();

  //   // Remove the link from the DOM
  //   document.body.removeChild(downloadLink);
  // };

  return (
    <Box>
      <Header />
      <ServerTable
        title={`All Bookings`}
        columns={isSupSubadminSrMan ? exportColumns : columns}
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

      {/* <BasicTable
        title={"All Bookings"}
        columns={isSupSubadminSrMan ? exportColumns : columns}
        rows={advanceSearchBooking}
        getRowId={(row) => row._id}
        exportHide={true}
        customButtons={
          <>
            {isSupSubadminSrMan && (
              <Button
                onClick={handleExport}
                startIcon={<FileDownload />}
                size="small"
              >
                Export
              </Button>
            )}
            {auth?.role === "sup_admin" && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
          </>
        }
        onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        rowSelectionModel={rowSelectionModel}
      /> */}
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
      </Menu>
    </>
  );
};

export default BookingsList;
