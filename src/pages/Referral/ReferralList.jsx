import { Box, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Delete, MoreVert } from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import { checkPermission, updateSearchParams } from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import ReferralHeader from "../../components/HrManagements/Referral/ReferralHeader";
import { useGetReferralDataQuery } from "../../store/services/referral";
import {
  referralColor,
  referralType,
  statusReferral,
} from "../../utils/menuItems";
import { useUserPermission } from "../../hooks/user";

const ReferralList = () => {
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const [openDelete, setOpenDelete] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });
  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };
  const {
    data: referral,
    isFetching,
    refetch,
  } = useGetReferralDataQuery(params);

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
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);

  const handleClose = () => {
    setRowSelectionModel([]);
  };

  const handleOpenDelete = () => {
    if (rowSelectionModel.length === 0) {
      toast.success("Please select at least 1 Referral");
      return;
    }
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    console.log("values", rowSelectionModel);
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.referralDelete, {
        refferal_ids: rowSelectionModel,
      });
      setRowSelectionModel([]);
      toast.success(data.message);
      setOpenDelete(false);
      refetch();
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };
  const columns = [
    {
      field: "clientName",
      headerName: "Name",
      valueGetter: (params) => params?.row?.clientName,
      minWidth: 200,
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email Address",
      valueGetter: (params) => params?.row?.email,
      minWidth: 300,
      flex: 1,
    },
    {
      field: "mobile",
      headerName: "Mobile Number",
      minWidth: 200,
      flex: 1,
    },
    {
      field: "type",
      headerName: "Referral Type",
      valueGetter: (params) => {
        const referType = referralType.find(
          (item) => item.value === params.row.type
        );
        return referType ? referType.label : params.row.type;
      },
      minWidth: 200,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      renderCell: (params) => {
        let status = params?.row?.status || "";
        return (
          <Typography color={referralColor[status]}>
            {statusReferral[status]}
          </Typography>
        );
      },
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
      <ReferralHeader />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
          px: 2,
        }}
      ></Box>

      <ServerTable
        title="Referral List"
        columns={columns}
        rows={referral?.data}
        getRowId={(row) => row._id}
        rowCountState={referral?.pagination?.totalItem}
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
        loading={isFetching}
        customButtons={
          <>
            {checkPermission(perm, "Passback", "deleteRecords", auth?.role) && (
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
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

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
        {checkPermission(perm, "Passback", "viewRecordDetails", auth?.role) && (
          <Link to={`/referral/${params?.row?._id}`}>
            <MenuItem>View Details</MenuItem>
          </Link>
        )}

        {/* <Link
            to={{
              pathname: "/referral/add-referral",
              search: `?id=${params.row?._id}`,
            }}
          >
            <MenuItem>Edit Referral</MenuItem>
          </Link> */}
      </Menu>
    </>
  );
};

export default ReferralList;
