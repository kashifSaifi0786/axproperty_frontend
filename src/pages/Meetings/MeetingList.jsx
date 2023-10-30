import React from "react";
import Header from "../../components/Meeting/Header";
import BasicTable from "../../components/BasicTable";
import { MoreVert } from "@mui/icons-material";
import { Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { formatDate } from "../../utils/commonMethods";

const MeetingList = () => {
  const { meetings } = useSelector((state) => state.meetings);

  const columns = [
    { field: "_id", headerName: "ID", minWidth: 150, flex: 1 },

    {
      field: "clientName",
      headerName: "Client Name",
      valueGetter: (params) => params.row.lead?.clientName,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "clientMobile",
      headerName: "Client Mobile",
      valueGetter: (params) => params.row.lead?.clientMobile,
      minWidth: 120,
      flex: 1,
    },
    {
      field: "productPitch",
      headerName: "Product Pitch",
      minWidth: 120,
      flex: 1,
    },
    {
      field: "self",
      headerName: "Self",
      valueGetter: (params) => (params.row.self ? "yes" : "No"),
      minWidth: 120,
      flex: 1,
    },

    {
      field: "meetingDate",
      headerName: "Meeting Date",
      valueGetter: (params) => formatDate(params.row.scheduleDate),
      minWidth: 120,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 120,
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
    <>
      <Header />
      <BasicTable
        columns={columns}
        rows={meetings}
        getRowId={(row) => row._id}
      />
    </>
  );
};

const More = (params) => {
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
        <Link to={`/meetings/${params.row._id}`}>
          <MenuItem>View Detials</MenuItem>
        </Link>
        {/* <MenuItem onClick={handleClose}>Edit</MenuItem>
        <MenuItem onClick={handleClose}>Delete</MenuItem> */}
      </Menu>
    </>
  );
};

export default MeetingList;
