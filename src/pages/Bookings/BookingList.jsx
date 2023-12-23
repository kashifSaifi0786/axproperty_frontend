import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import React, { useState,useMemo } from "react";
import Header from "../../components/Booking/Header";
import BasicTable from "../../components/BasicTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import { formatDate } from "../../utils/commonMethods";
import { useDispatch, useSelector } from "react-redux";
import { Delete, MoreVert } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { getBookigs } from "../../store/reducers/booking";
import { toast } from "react-toastify";

const BookingsList = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { bookings } = useSelector((state) => state.bookings);
  const {advanceSearch} = useSelector((state)=> state.advanceSearch)
  const {type, exist} = useSelector((state)=> state.query)
  const [openDelete, setOpenDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);

  
  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        Apis.deleteBookingsById,
        rowSelectionModel
      );
      setRowSelectionModel([]);
      dispatch(getBookigs());
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select atleast 1 Booking");
      return;
    }
    setOpenDelete(true);
  };

  const columns = [
    {
      field: "projectName",
      headerName: "Project Name",
      renderCell: (params) => (
        <Link to={`/bookings/${params.row._id}`}>{params.row.projectName}</Link>
      ),
      minWidth: 100,
      flex: 1,
    },
    {
      field: "unit",
      headerName: "Unit Number",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "areaSQFT",
      headerName: "Area SQFT",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Registration Date",
      valueGetter: (params) => formatDate(params.row.createdAt),
      minWidth: 100,
      flex: 1,
    },
    {
      field: "token",
      headerName: "Token",
      valueGetter: (params) => (params.row.token ? "Paid" : "UnPaid"),
      minWidth: 100,
      flex: 1,
    },
    {
      field: "bookingAmount",
      headerName: "Booking Amount",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "commission",
      headerName: "Total Commission",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => <More {...params} />,
      sortable: false,
      minWidth: 150,
      flex: 1,
    },
  ];

  const advanceSearchBooking = useMemo(() => {
    if (exist === true &&  type === "booking") {
      return advanceSearch
      
    }else{
      return bookings;
    }
   
  }, [advanceSearch, bookings, exist, type]);

  return (
    <Box>
      <Header />

      <BasicTable
        title={"All Bookings"}
        columns={columns}
        rows={advanceSearchBooking}
        getRowId={(row) => row._id}
        customButtons={
          <>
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
      />
      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete`}
        actionButtonLabel={"Delete"}
        handleConfirm={handleDelete}
        handleClose={() => setOpenDelete(false)}
        loading={loading}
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
        <Link to={`/bookings/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {(auth?.role === "sup_admin" || params.row.createdBy === auth?._id) &&
          params.row.status !== "approved" && (
            <Link to={`/bookings/addBooking?type=booking&id=${params.row._id}`}>
              <MenuItem>Edit</MenuItem>
            </Link>
          )}
      </Menu>
    </>
  );
};

export default BookingsList;
