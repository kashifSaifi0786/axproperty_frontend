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
import InvoiceHeader from "../../components/Invoice/InvoiceHeader";
import { useGetInvoiceDataQuery } from "../../store/services/Invoice";

const InvoiceList = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { type, query } = useSelector((state) => state.query);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [invoiceType, setInvoiceType] = useState(
    localStorage.getItem("invoiceType") || "invoice"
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
  const checkQuery = type === "invoice";

  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    type: invoiceType,
    ...(checkQuery && query),
  };

  const { data, isFetching, refetch } = useGetInvoiceDataQuery(params);
  console.log("invoiceLIst", data);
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

  const handleDelete = async () => {
    console.log("values", rowSelectionModel);
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.invoiceDelete, {
        ids: rowSelectionModel,
      });
      setRowSelectionModel([]);
      refetch();
      toast.success(data.message);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const columns = [
    {
      field: "invoiceNumber",
      headerName: "Invoice Number",
      valueGetter: (params) =>
        params?.row?.invoiceNo ? params?.row?.invoiceNo : "N/A",

      minWidth: 200,
      flex: 1,
    },
    {
      field: "unitNumber",
      headerName: "Unit Number",
      valueGetter: (params) =>
        params?.row?.unitNumber ? params?.row?.unitNumber : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "developer",
      headerName: "Developer Name",
      valueGetter: (params) =>
        params?.row?.developer?.name ? params?.row?.developer?.name : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "clientName",
      headerName: "Client Name",
      valueGetter: (params) => params?.row?.clientName,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "saleDate",
      headerName: "Sales Date",
      valueGetter: (params) => params?.row?.saleDate,
      minWidth: 100,
      flex: 1,
    },
    {
      field: "vatPercent",
      headerName: "VAT %",
      valueGetter: (params) => params?.row?.vatPercent,
      minWidth: 100,
      flex: 1,
    },
    {
      field: "vatAmount",
      headerName: "VAT Amount",
      valueGetter: (params) => params?.row?.vatAmount,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "totalExcludedVat",
      headerName: "Total Amount (without VAT)",
      valueGetter: (params) => params?.row?.totalExcludedVat,
      minWidth: 180,
      flex: 1,
    },
    {
      field: "totalIncludedVat",
      headerName: "Total Amount (with VAT)",
      valueGetter: (params) => params?.row?.totalIncludedVat,
      minWidth: 180,
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Creation Date",
      valueGetter: (params) => {
        const date = params?.row?.createdAt
          ? formatDate(params.row.createdAt)
          : "N/A";
        return date;
      },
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
      <InvoiceHeader
        expenseType={invoiceType}
        setExpenseType={setInvoiceType}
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
        title={`Invoice List`}
        columns={columns}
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
            {isAdmin && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
            {/* <Link to={"/invoice/add-invoice"}>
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
                Create Invoice
              </Button>
            </Link> */}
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
        <Link to={`/invoice/invoice-details/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
};

export default InvoiceList;
