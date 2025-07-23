import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { Delete, FileDownload, MoreVert } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  HrmsStatusInterviewObj,
  interviewStatusColor,
} from "../../../utils/menuItems";
import BasicDialog from "../../BasicDialog";
import ConfirmDialog from "../../ConfirmDialog";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import {
  formatDate,
  formatTime,
  updateSearchParams,
} from "../../../utils/commonMethods";
import ServerTable from "../../ServerTable";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import UpdateSalaryStatus from "./UpdateSalaryStatus";
import { clearQuery } from "../../../store/reducers/query";

const SalarySlipsList = ({
  search,
  setSearch,
  advanceSearchParams,
  isAdvanceSearchApplied,
  handleClearAdvanceSearch,
}) => {
  const { auth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [salaryStatus, setSalaryStatus] = useState("All"); // Paid | Unpaid | Pending | All
  const [selectedMonth, setSelectedMonth] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [rowCountState, setRowCountState] = useState(0);
  const [openUpdateModel, setOpenUpdateModel] = useState(false);
  const [recalculatingId, setRecalculatingId] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const { query, type } = useSelector((state) => state.query);

  const [_id, setId] = useState(null);

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    status: salaryStatus === "All" ? "" : salaryStatus,
  };

  const monthIndices = {
    0: "Jan",
    1: "Feb",
    2: "Mar",
    3: "Apr",
    4: "May",
    5: "Jun",
    6: "Jul",
    7: "Aug",
    8: "Sep",
    9: "Oct",
    10: "Nov",
    11: "Dec",
  };

  console.log({ advanceSearchParams, isAdvanceSearchApplied });

  const getSalaryData = async () => {
    setLoading(true);

    const queryParams = {
      page: paginationModel.page + 1,
      limit: paginationModel.pageSize,
      search,
      ...(isAdvanceSearchApplied && type == "salary"
        ? {
            ...query,
            exclude: JSON.stringify(query?.exclude || {}),
          }
        : {
            status: salaryStatus === "All" ? "" : salaryStatus,
            ...(selectedMonth && {
              month: selectedMonth.month,
              year: selectedMonth.year,
            }),
          }),
    };

    try {
      const { data } = await API_AXIOS.get(`${Apis.getSalarySlips}`, {
        params: queryParams,
      });
      console.log({ salary_data: data });

      setRows(data?.data?.data);
      setRowCountState((prev) => data?.data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    const shouldCall =
      !isAdvanceSearchApplied || (isAdvanceSearchApplied && type === "salary");

    if (shouldCall) {
      getSalaryData();
    }
  }, [
    paginationModel?.page,
    salaryStatus,
    selectedMonth,
    search,
    query,
    isAdvanceSearchApplied,
    type,
  ]);

  const handleOpenFile = (id) => {
    setId(id);
    setOpenUpdateModel(true);
  };

  const handleShowUpdateScreen = (id) => {
    setId(id);
    setOpenUpdateModel(true);
  };

  const handleCloseShowUpdateScreen = () => {
    setId(null);
    setOpenUpdateModel(false);
  };

  const handleExportSalarySlip = async (id) => {
    setDownloadingId(id);
    try {
      const response = await API_AXIOS.get(
        `${Apis.getSalarySlips}/${id}/download`,
        {
          responseType: "blob",
        }
      );

      const fileName = `salary-slip-${id}.pdf`;
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Salary slip downloaded successfully");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download salary slip");
    } finally {
      setDownloadingId(null);
    }
  };

  const handleRecalculateSalary = async (id) => {
    setRecalculatingId(id);
    try {
      const {
        data: { data },
      } = await API_AXIOS.get(`${Apis.getSalarySlips}/${id}/recalculate`);

      toast.success(data?.message || "Salary recalculated successfully");
      getSalaryData();
    } catch (error) {
      console.log({ error });
      toast.error("Failed to recalculate salary");
    } finally {
      setRecalculatingId(null);
    }
  };

  const baseColumns = [
    {
      field: "name",
      headerName: "User Name",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params.row?.user?.name || "",
    },
    {
      field: "department",
      headerName: "Department",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params.row?.department?.name || "",
    },
    {
      field: "team",
      headerName: "Team",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params.row?.team?.name || "",
    },
    {
      field: "total",
      headerName: "Salary Amount",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "month",
      headerName: "Month",
      minWidth: 120,
      flex: 1,
      valueGetter: (params) => {
        const month = Number(params.row?.month);
        return monthIndices[month] || "";
      },
    },
  ];

  // Add this only if salaryStatus is 'All'
  const statusColumn = {
    field: "status",
    headerName: "Status",
    minWidth: 120,
    flex: 1,
    renderCell: ({ value }) => (
      <Typography
        fontWeight={600}
        color={
          value === "Paid"
            ? "success.main"
            : value === "Unpaid"
            ? "error.main"
            : "warning.main"
        }
      >
        {value}
      </Typography>
    ),
  };

  // Always render "action" column
  const actionColumn = {
    field: "action",
    headerName: "Action",
    renderCell: (params) => (
      <More
        params={params}
        handleOpenFile={handleOpenFile}
        handleOpenDelete={() => {}}
        handleShowUpdateScreen={handleShowUpdateScreen}
        handleRecalculateSalary={handleRecalculateSalary}
        handleExportSalarySlip={handleExportSalarySlip}
        downloadingId={downloadingId}
        recalculatingId={recalculatingId}
      />
    ),
    sortable: false,
    minWidth: 100,
    flex: 1,
  };

  // Merge columns conditionally
  const columns = [
    ...baseColumns,
    ...(salaryStatus === "All" ? [statusColumn] : []),
    actionColumn,
  ];

  return (
    <>
      <Box
        sx={{
          marginTop: "2rem",
        }}
      >
        <ServerTable
          title="Salary Slips"
          columns={columns}
          rows={rows}
          getRowId={(row) => row._id}
          rowCountState={rowCountState} // since it's static
          paginationModel={paginationModel}
          setPaginationModel={(newModel) => {
            updateSearchParams(setSearchParams, { page: newModel.page });
            setPaginationModel(newModel);
          }}
          // onRowSelectionModelChange={(newRowSelectionModel) => {
          //   setRowSelectionModel(newRowSelectionModel);
          // }}
          // rowSelectionModel={rowSelectionModel}
          onSearchChange={(v) => setSearch(v)}
          loading={loading}
          showSearchBar={false}
          enableRowSelection={false}
          customButtons={
            isAdvanceSearchApplied ? (
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  dispatch(clearQuery());
                  handleClearAdvanceSearch();
                }}
              >
                Clear All Filter
              </Button>
            ) : (
              <Box sx={{ display: "flex", gap: 2 }}>
                <StatusDropDown
                  value={salaryStatus}
                  onChange={(val) => setSalaryStatus(val)}
                  emptyRow={() => setRows([])}
                />
                <MonthYearDropdown
                  value={selectedMonth}
                  onChange={(val) => setSelectedMonth(val)}
                  emptyRow={() => setRows([])}
                />
              </Box>
            )
          }
        />
      </Box>

      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete?`}
        actionButtonLabel={"Delete"}
        handleConfirm={() => {}}
        handleClose={() => setOpenDelete(false)}
        loading={loading}
      />

      <BasicDialog
        b
        open={openUpdateModel}
        handleClose={handleCloseShowUpdateScreen}
        // title={"Reschedule Time"}
      >
        <UpdateSalaryStatus
          open={openUpdateModel}
          handleClose={handleCloseShowUpdateScreen}
          id={_id}
          refetch={getSalaryData}
        />
      </BasicDialog>
    </>
  );
};
export default SalarySlipsList;

const More = ({
  params,
  handleOpenFile,
  handleOpenDelete,
  handleRecalculateSalary,
  handleShowUpdateScreen,
  handleExportSalarySlip,
  recalculatingId,
  downloadingId,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const id = params?.row?._id;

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
        <Link to={`/HrManagement/salary-slips/details/${params.row._id}`}>
          <MenuItem>View Slip</MenuItem>
        </Link>
        <MenuItem
          onClick={() => handleExportSalarySlip(id)}
          disabled={downloadingId === id}
        >
          {downloadingId === id ? (
            <>
              <CircularProgress size={16} sx={{ mr: 1 }} /> Exporting...
            </>
          ) : (
            "Export Slip"
          )}
        </MenuItem>

        <MenuItem onClick={() => handleShowUpdateScreen(id)}>
          Update Status
        </MenuItem>
        {params.row.status !== "Paid" && (
          <MenuItem
            onClick={() => handleRecalculateSalary(id)}
            disabled={recalculatingId === id}
          >
            {recalculatingId === id ? (
              <>
                <CircularProgress size={16} sx={{ mr: 1 }} /> Recalculating...
              </>
            ) : (
              "Salary Recalculate"
            )}
          </MenuItem>
        )}
      </Menu>
    </>
  );
};

const StatusDropDown = ({ value, onChange, emptyRow }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const salaryStatusList = ["Paid", "Unpaid", "Pending", "All"];

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSelect = (option) => {
    setAnchorEl(null);
    if (value !== option) {
      emptyRow();
      onChange(option);
    }
  };

  return (
    <Box sx={{ minWidth: 150, width: 150 }}>
      <Button
        variant="outlined"
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{
          textTransform: "capitalize",
          minWidth: 150,
          display: "flex",
          color: "black",
          borderColor: "#ccc",
          alignItems: "center",
          justifyContent: "space-between",
          paddingRight: 1.5,
          paddingLeft: 1.5,
        }}
      >
        {value}
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        {salaryStatusList.map((status) => (
          <MenuItem onClick={() => handleSelect(status)}>{status}</MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

const MonthYearDropdown = ({ value, onChange, emptyRow }) => {
  return (
    <Box sx={{ minWidth: 150, width: 150 }}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          views={["year", "month"]}
          value={
            value
              ? dayjs().set("year", value.year).set("month", value.month)
              : null
          }
          onChange={(newValue) => {
            if (newValue) {
              emptyRow();
              onChange({
                month: dayjs(newValue).month(), // 0 = Jan, 11 = Dec
                year: dayjs(newValue).year(),
              });
            }
          }}
          format="MMM YYYY"
          slotProps={{
            textField: {
              size: "small",
              sx: {
                "& .MuiInputBase-root": {
                  height: "36px",
                  fontSize: "0.875rem",
                  paddingRight: "14px",
                  paddingLeft: "14px",
                  borderRadius: "4px",
                  borderColor: "#ccc",
                },
                "& .MuiInputBase-input": {
                  padding: "8px 0",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#ccc",
                },
                minWidth: 150,
              },
            },
          }}
        />
      </LocalizationProvider>
    </Box>
  );
};
