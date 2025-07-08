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
import { useGetExpenseDataQuery } from "../../store/services/expense";
import { getExpenseCat } from "../../store/reducers/expenseCat";
import { expenseCatList } from "../../store/services/expenseCat";
import { useUserPermission } from "../../hooks/user";

const ExpenseCatList = () => {
  // const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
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

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    type: expenseType,
    ...(checkQuery && query),
  };
  const { data: expense, isFetching, refetch } = useGetExpenseDataQuery(params);

  console.log("expense", expense);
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
      const { data } = await API_AXIOS.post(Apis.deleteExpenseCat, {
        ids: rowSelectionModel,
      });
      console.log("data", data);
      setRowSelectionModel([]);
      // dispatch(getExpenseCat());
      // dispatch(expenseCatList.util.invalidateTags(["ExpenseCat"]));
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
      field: "CategoryName",
      headerName: "Expense Category",
      valueGetter: (params) =>
        params?.row?.CategoryName ? params?.row?.CategoryName : "N/A",
      minWidth: 200,
      flex: 1,
    },
    {
      field: "subCategoryName",
      headerName: "Sub Categories",
      valueGetter: (params) => {
        const subCategory = params?.row?.subCategory;
        if (subCategory && subCategory.length > 0) {
          return (
            subCategory.map((item) => item.subCategoryName).join(", ") || "N/A"
          );
        }
        return "N/A";
      },
      minWidth: 300,
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Creation Date",
      valueGetter: (params) =>
        params?.row?.createdAt ? formatDate(params?.row?.createdAt) : "N/A",
      minWidth: 200,
      flex: 1,
    },
    {
      field: "updatedAt",
      headerName: "Last Update",
      valueGetter: (params) =>
        params?.row?.updatedAt ? formatDate(params?.row?.updatedAt) : "N/A",
      minWidth: 200,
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
        title={`Expense Categories`}
        columns={columns}
        rows={expense?.data}
        getRowId={(row) => row?._id}
        rowCountState={expense?.pagination?.totalItem}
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
            {checkPermission(
              perm,
              "Expenses",
              "deleteCategory",
              auth?.role
            ) && (
              <IconButton color="custom" onClick={handleOpenDelete}>
                <Delete />
              </IconButton>
            )}
            {checkPermission(perm, "Expenses", "addCategory", auth?.role) && (
              <Link to={"/expense/add-category"}>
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
        {checkPermission(perm, "Expenses", "viewCategory", auth?.role) && (
          <Link to={`/expense/category-details/${params?.row?._id}`}>
            <MenuItem>View Details</MenuItem>
          </Link>
        )}

        {checkPermission(perm, "Expenses", "editCategory", auth?.role) && (
          <Link
            to={{
              pathname: "/expense/add-category",
              search: `?id=${params.row?._id}`,
            }}
          >
            <MenuItem>Edit</MenuItem>
          </Link>
        )}
      </Menu>
    </>
  );
};

export default ExpenseCatList;
