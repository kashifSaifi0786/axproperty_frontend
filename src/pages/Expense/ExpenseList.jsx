import { Box, Button, IconButton, Menu, MenuItem } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Delete, MoreVert } from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import {
  checkPermission,
  formatDate,
  updateSearchParams,
} from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import ExpenseHeader from "../../components/Expense/ExpenseHeader";
import {
  expenseCatList,
  useGetExpenseCatDataQuery,
} from "../../store/services/expenseCat";
import { getExpenseCat } from "../../store/reducers/expenseCat";
import { useUserPermission } from "../../hooks/user";

const ExpenseList = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const { type } = useSelector((state) => state.query);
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

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    // type: expenseType,
    // ...(checkQuery && query),
  };
  const {
    data: expenseCat,
    refetch,
    isFetching,
  } = useGetExpenseCatDataQuery(params);
  console.log("dataCat", expenseCat);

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

  const handleDelete = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.deleteExpenseList, {
        ids: rowSelectionModel,
      });
      setRowSelectionModel([]);
      dispatch(getExpenseCat());
      dispatch(expenseCatList.util.invalidateTags(["ExpenseCat"]));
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
      field: "responsiblePerson",
      headerName: "Responsible Person",
      valueGetter: (params) => params?.row?.responsiblePerson?.name,
      minWidth: 200,
      flex: 1,
    },
    {
      field: "team",
      headerName: "Team Name",
      valueGetter: (params) =>
        params?.row?.team ? params?.row?.team?.name : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "expenseCategory",
      headerName: "Expense Category",
      valueGetter: (params) =>
        params?.row?.expenseCategory?.name
          ? params?.row?.expenseCategory?.name
          : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "expenseSubCategory",
      headerName: "Sub Categories",
      valueGetter: (params) =>
        params?.row?.expenseSubCategory?.name
          ? params?.row?.expenseSubCategory?.name
          : "N/A",
      minWidth: 150,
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
      valueGetter: (params) =>
        `${parseFloat(params?.row?.vatAmount).toFixed(2)}`,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "amountExcludedVat",
      headerName: "Amount (without VAT)",
      valueGetter: (params) =>
        `${parseFloat(params?.row?.amountExcludedVat).toFixed(2)}`,
      minWidth: 180,
      flex: 1,
    },
    {
      field: "expenseDate",
      headerName: "Expense Date",
      valueGetter: (params) =>
        params?.row?.expenseDate ? formatDate(params?.row?.expenseDate) : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Creation Date",
      valueGetter: (params) =>
        params?.row?.createdAt ? formatDate(params?.row?.createdAt) : "N/A",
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
        title="Expense List"
        columns={columns}
        rows={expenseCat?.data || []}
        getRowId={(row) => row._id}
        rowCountState={expenseCat?.pagination?.totalItem}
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
            {checkPermission(perm, "Expenses", "delete", auth?.role) && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
            {checkPermission(perm, "Expenses", "add", auth?.role) && (
              <Link to="/expense/add-expense">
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
                  Add Expenses
                </Button>
              </Link>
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
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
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
        {checkPermission(perm, "Expenses", "viewDetails", auth?.role) && (
          <Link to={`/expense/expense-details/${params.row._id}`}>
            <MenuItem>View Details</MenuItem>
          </Link>
        )}
        {checkPermission(perm, "Expenses", "edit", auth?.role) && (
          <Link
            to={{
              pathname: "/expense/add-expense",
              search: `?id=${params.row._id}`,
            }}
          >
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
      </Menu>
    </>
  );
};

export default ExpenseList;
