import { Box, Menu, MenuItem } from "@mui/material";
import React from "react";
import Header from "../../components/Booking/Header";
import BasicTable from "../../components/BasicTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import BasicDialog from "../../components/BasicDialog";
import { formatDate } from "../../utils/commonMethods";
import { useSelector } from "react-redux";
import { MoreVert } from "@mui/icons-material";
import { Link } from "react-router-dom";

const BookingsList = () => {
  const { bookings } = useSelector((state) => state.bookings);

  const columns = [
    {
      field: "projectName",
      headerName: "Project Name",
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
      field: "action",
      headerName: "Action",
      renderCell: (params) => <More {...params} />,
      sortable: false,
      minWidth: 150,
      flex: 1,
    },
  ];

  return (
    <Box>
      <Header />

      <BasicTable
        title={"All Bookings"}
        columns={columns}
        rows={bookings}
        getRowId={(row) => row._id}
        // onRowSelectionModelChange={(newRowSelectionModel) => {
        //   setRowSelectionModel(newRowSelectionModel);
        // }}
        // rowSelectionModel={rowSelectionModel}
      />
      <ConfirmDialog
        open={false}
        title={`Are you sure, you want to multiple delete`}
        actionButtonLabel={"Delete"}
        handleConfirm={() => {}}
        handleClose={() => {}}
      />
      <BasicDialog
        open={false}
        handleClose={() => {}}
        title={"Assign Lead"}
      ></BasicDialog>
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
          <MenuItem>View Detials</MenuItem>
        </Link>
        {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <Link to={``}>
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
      </Menu>
    </>
  );
};

export default BookingsList;
