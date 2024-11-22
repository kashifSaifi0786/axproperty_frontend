import { Box, Button, IconButton, Menu, MenuItem } from "@mui/material";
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
import { leadsApi } from "../../store/services/leads";
import DownloadExcel from "../../components/DownloadExcel";
import ProjectHeader from "../../components/Project/ProjectHeader";
import { useGetProjectsDataQuery } from "../../store/services/project";
import ExpenseHeader from "../../components/Expense/ExpenseHeader";

const InvoiceList = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { type, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [expenseType, setExpenseType] = useState(
    localStorage.getItem("expenseType") || "expense"
  );
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });
  const checkQuery = type === "expense";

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
      toast.success("Please select at least 1 Expense");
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
      toast.success("Please select at least 1 Expense");
      return;
    }
    setOpenDelete(true);
  };

  const columns = [
    {
      field: "sno",
      headerName: "Sr. No.",
      minWidth: 100,
      flex: 1,
      //   valueGetter: (params) =>
      //     params?.row?.projectName ? params?.row?.projectName : "N/A",
    },
    {
      field: "creationDate",
      headerName: "Invoice Number",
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
      headerName: "Unit Number",
      valueGetter: (params) => params?.row?.totalLeads,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "srManager",
      headerName: "Developer Name",
      valueGetter: (params) =>
        params?.row?.srManager?.name ? params?.row?.srManager?.name : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "toember",
      headerName: "Client Name",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "totMember",
      headerName: "Sales Date",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 100,
      flex: 1,
    },
    {
      field: "totdMember",
      headerName: "VAT %",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 100,
      flex: 1,
    },
    {
      field: "totalfMembr",
      headerName: "VAT Amount",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "totalMdsemr",
      headerName: "Total Amount (without VAT)",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 180,
      flex: 1,
    },
    {
      field: "totalMdsaemr",
      headerName: "Total Amount (with VAT)",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 180,
      flex: 1,
    },
    {
      field: "toedmber",
      headerName: "Creation Date",
      valueGetter: (params) => params?.row?.totalMembers,
      minWidth: 150,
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
      <ExpenseHeader
        expenseType={expenseType}
        setExpenseType={setExpenseType}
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
        title={`Expense List`}
        columns={columns}
        // rows={data?.data}
        // getRowId={(row) => row._id}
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
        // loading={isFetching}
        customButtons={
          <>
            {isAdmin && (
              <IconButton color="custom">
                <Delete />
              </IconButton>
            )}
            <Link to={" "}>
              <Button
                variant="contained"
                color="custom"
                sx={{
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                    padding: "5px 20px",
                    mr: "5px",
                  },
                }}
              >
                Add Categories
              </Button>
            </Link>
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
        <Link to={""}>
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
};

export default InvoiceList;
