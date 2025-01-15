import { Box, Menu, MenuItem } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { MoreVert } from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import { formatDate, updateSearchParams } from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import IncentiveHeader from "../../components/Incentive/IncentiveHeader";
import { useGetIncentivesDataQuery } from "../../store/services/Incentive";

const InvoiceList = () => {
  // const { auth } = useSelector((state) => state.auth);
  const { type } = useSelector((state) => state.query);
  const [expenseType, setExpenseType] = useState(
    localStorage.getItem("incentiveType") || "incentive"
  );
  const [search, setSearch] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });
  const checkQuery = type === "incentive";

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    // type: expenseType,
    // ...(checkQuery && query),
  };
  const {
    data: incentiveList,
    refetch,
    isFetching,
  } = useGetIncentivesDataQuery(params);

  // const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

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

  //   const handleClickOpen = (project) => {
  //     if (rowSelectionModel.length === 0) {
  //       toast.success("Please select at least 1 Expense");
  //       return;
  //     }
  //     setOpen(true);
  //   };

  //   const handleClose = () => {
  //     setRowSelectionModel([]);
  //     setOpen(false);
  //   };

  //   const handleOpenDelete = () => {
  //     if (rowSelectionModel.length === 0) {
  //       toast.success("Please select at least 1 Expense");
  //       return;
  //     }
  //     setOpenDelete(true);
  //   };

  //   const handleDelete = async () => {
  //     setLoading(true);
  //     try {
  //       const { data } = await API_AXIOS.post(Apis.deleteExpenseList, {
  //         ids: rowSelectionModel,
  //       });
  //       setRowSelectionModel([]);
  //       dispatch(getExpenseCat());
  //       dispatch(expenseCatList.util.invalidateTags(["ExpenseCat"]));
  //       refetch();
  //       toast.success(data.message);
  //       setOpenDelete(false);
  //     } catch (err) {
  //       toast.error(err?.response?.data || err);
  //     }
  //     setLoading(false);
  //   };

  const columns = [
    {
      field: "user",
      headerName: "User Name",
      valueGetter: (params) =>
        params?.row?.user?.name ? params?.row?.user?.name : "N/A",
      minWidth: 200,
      flex: 1,
    },
    {
      field: "month",
      headerName: "Months",
      valueGetter: (params) =>
        params?.row ? months[params?.row?.month] : "N/A",
      // params?.row?.month ? console.log(params?.row?.month) : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "year",
      headerName: "Year",
      valueGetter: (params) => (params?.row?.year ? params?.row?.year : "N/A"),
      minWidth: 150,
      flex: 1,
    },
    {
      field: "updatedAt",
      headerName: "Last Update",
      valueGetter: (params) =>
        params?.row?.updatedAt ? formatDate(params?.row?.updatedAt) : "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) =>
        params?.row?.status ? params?.row?.status : "N/A",
      minWidth: 100,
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
      <IncentiveHeader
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
        title="Individual Incentive"
        columns={columns}
        rows={incentiveList?.data || []}
        getRowId={(row) => row._id}
        rowCountState={incentiveList?.pagination?.totalItem}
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
    </Box>
  );
};

const More = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  // const { auth } = useSelector((state) => state.auth);
  // const isSupSubAdmin = ["sup_admin", "sub_admin"].includes(auth?.role);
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
        <Link to={`/incentive/details/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
};

export default InvoiceList;
