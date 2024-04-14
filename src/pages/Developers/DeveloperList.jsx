import React, { useCallback, useState } from "react";
import Header from "../../components/Developer/Header";
import BasicTable from "../../components/BasicTable";
import { Close, Delete, MoreVert } from "@mui/icons-material";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import BasicDialog from "../../components/BasicDialog";
import AddDeveloper from "./AddDeveloper";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { getDeveloper } from "../../store/reducers/developer";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";

const DeveloperList = () => {
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const { developers } = useSelector((state) => state.developers);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const dispatch = useDispatch();
  const [id, setId] = useState("");

  const handleUpdate = (id) => {
    setId(id);
    setOpenDialog(true);
  };

  const columns = [
    {
      field: "name",
      headerName: "Name",
      minWidth: 200,
      // flex: 1,
    },
    {
      field: "location",
      headerName: "Location",
      minWidth: 180,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => <More {...params} setId={handleUpdate} />,
      sortable: false,
      width: 80,
    },
  ];

  const handleOpenDialog = useCallback(() => {
    setOpenDialog(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpenDialog(false);
    setId("");
  }, []);

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Developer");
      return;
    }
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.developer}/deleteDevelopersByIds`,
        rowSelectionModel
      );
      setRowSelectionModel([]);
      dispatch(getDeveloper());
      toast.success(data);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  //   const handleDeleteClose = () => {
  //     setRowSelectionModel([]);
  //     // setOpen(false);
  //   };

  return (
    <div>
      <Header handleOpen={handleOpenDialog} />
      <BasicTable
        title={"Developers"}
        columns={columns}
        rows={developers}
        getRowId={(row) => row._id}
        customButtons={
          <IconButton color="custom" onClick={handleOpenDelete}>
            <Delete />
          </IconButton>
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
        loading={loading}
        handleClose={() => {
          handleClose();
          setOpenDelete(false);
        }}
      />
      <BasicDialog
        open={openDialog}
        title={"Add Developer"}
        handleClose={handleClose}
      >
        <AddDeveloper id={id} handleClose={handleClose} />
      </BasicDialog>
    </div>
  );
};

const More = ({ row, setId }) => {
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
        {/* <Link to={`/developers/addDeveloper?id=${params.row._id}`}> */}
        <MenuItem onClick={() => setId(row._id)}>Edit</MenuItem>
        {/* </Link> */}
      </Menu>
    </>
  );
};

export default DeveloperList;
