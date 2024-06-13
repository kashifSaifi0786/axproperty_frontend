import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate, updateSearchParams } from "../../../utils/commonMethods";
import { formatTime } from "../../../utils/commonMethods";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { toast } from "react-toastify";
import { HrmsStatusObj } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";
import IssueList from "../../../components/HrManagements/Attendance/IssueList";
import { useSelector } from "react-redux";
import { useGetAttendaceDataQuery } from "../../../store/services/attendance";
import dayjs from "dayjs";

const colors = {
  leave: "#0095FF",
  absent: "red",
  present: "green",
  halfDay: "yellow",
};

const columns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 150,
    flex: 1,
  },

  {
    field: "createdAt",
    headerName: "Date",
    valueGetter: (params) => `${formatDate(params.row.createdAt)}`,
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedIn",
    headerName: "Punch-In",
    renderCell: (params) => {
      const status = params.row.status;
      // if (status === "leave") {
      //   return <Typography sx={{ color: "#0095FF" }}>Leave</Typography>;
      // } else if (status === "absent") {
      //   return <Typography sx={{ color: "#FF0000" }}>Absent</Typography>;
      // } else {
      return (
        <Typography sx={{ color: colors[status] }}>
          {params.row.punchedIn
            ? formatTime(params.row.punchedIn)
            : HrmsStatusObj[status]}
        </Typography>
      );
      // } else if (status === "halfDay") {
      //   return (
      //     <Typography sx={{ color: "#4ABC04" }}>
      //       {formatTime(params.row.punchedIn)}
      //     </Typography>
      //   );
      // }
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedOut",
    headerName: "Punch-Out",
    renderCell: (params) => {
      const status = params.row.status;
      // if (status === "leave") {
      //   return <Typography sx={{ color: "#0095FF" }}>Leave</Typography>;
      // } else if (status === "absent") {
      //   return <Typography sx={{ color: "#FF0000" }}>Absent</Typography>;
      // } else if (status === "present") {
      // } else {
      return (
        <Typography sx={{ color: colors[status] }}>
          {params.row.punchedOut
            ? formatTime(params.row.punchedOut)
            : HrmsStatusObj[status]}
        </Typography>
      );
      // } else if (status === "halfDay") {
      //   return (
      //     <Typography sx={{ color: "#FF0000" }}>
      //       {params.row.punchedOut ? formatTime(params.row.punchedOut) : "--"}
      //     </Typography>
      //   );
      // }
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    renderCell: (params) => {
      const status = [params.row.status] || "";
      return (
        <Typography color={statusColor[status]}>
          {HrmsStatusObj[status]}
        </Typography>
      );
    },
    minWidth: 100,
    flex: 1,
  },

  {
    field: "resolveRemarks",
    headerName: "Remark",
    minWidth: 200,
    flex: 1,
  },
  {
    field: "raise",
    headerName: "Raise Issue",
    minWidth: 100,
    renderCell: (params) => <RiaseIssues {...params} />,
    flex: 1,
  },

  {
    field: "action",
    headerName: "",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 80,
    flex: 1,
  },
];

const AgentAttendence = () => {
  const { auth } = useSelector((state) => state.auth);
  const { id } = useParams();
  let [searchParams, setSearchParams] = useSearchParams();
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });
  const [tableSearch, setTableSearch] = useState("");
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState(
    searchParams.get("startDate") ? dayjs(searchParams.get("startDate")) : ""
  );
  const [endDate, setEndDate] = useState(
    searchParams.get("endDate") ? dayjs(searchParams.get("endDate")) : ""
  );

  const { data, isFetching } = useGetAttendaceDataQuery({
    page: paginationModel.page + 1,
    search,
    startDate,
    endDate,
    userId: id,
  });

  useEffect(() => {
    const myTimeout = setTimeout(() => {
      setSearch(tableSearch);
    }, 1000);
    return () => {
      clearTimeout(myTimeout);
    };
  }, [tableSearch]);

  useEffect(() => {
    updateSearchParams(setSearchParams, { page: paginationModel.page });
  }, [paginationModel.page, setSearchParams]);

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <Box sx={{ width: "100%" }}>
      <HrBasicTable
        columns={columns}
        rows={data?.data || []}
        title={"Attendance"}
        exportHide={false}
        getRowId={(row) => row._id}
        rowCountState={data?.pagination?.totalItem}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        // handleSearchChange={handleSearch}
        startDate={startDate}
        endDate={endDate}
        handleSearchChange={(v) => {
          handleSearchChange(v, setTableSearch, setPaginationModel);
          updateSearchParams(setSearchParams, { search: v });
        }}
        setStartDate={(v) => {
          handleSearchChange(v, setStartDate, setPaginationModel);
          updateSearchParams(setSearchParams, { startDate: v });
        }}
        setEndDate={(v) => {
          handleSearchChange(v, setEndDate, setPaginationModel);
          updateSearchParams(setSearchParams, { endDate: v });
        }}
        loading={isFetching}
      />
      {auth?.role === "agent" && <IssueList />}
    </Box>
  );
};

export default AgentAttendence;

// const TitleWithIcon = () => {
//   return (
//     <Box sx={{ display: "flex", alignItems: "center" }}>
//       <Typography variant="h6" component="div">
//         March,24
//       </Typography>
//       <CalendarMonthIcon sx={{ color: "black" }} />
//     </Box>
//   );
// };

const More = (params) => {
  return (
    <Link
      to={`/HrManagement/attendenceDetails/${params?.row?._id}`}
      style={{ textDecoration: "none", color: "#FFC857" }}
    >
      View
    </Link>
  );
};

const RiaseIssues = (params) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remarks, setRemarks] = useState("");
  const handleOpenDialog = (id) => {
    setOpenDialog(true);
  };

  const handleCloseDialog = (id) => {
    setOpenDialog(false);
  };

  const handleSubmit = async (id) => {
    try {
      setLoading(true);
      const { data } = await API_AXIOS.post(`${Apis.hrmsRaiseIssues}/${id}`, {
        remarks,
      });

      toast.success(data?.message);
      handleCloseDialog(id);
      window.location.reload();
    } catch (error) {
      toast.error(error?.response?.data);
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Link
        onClick={() => handleOpenDialog(params?.row?._id)}
        style={{ color: "#FFC857", cursor: "pointer" }}
      >
        Raise Issues
      </Link>
      <ConfirmDialog open={openDialog} handleClose={handleCloseDialog}>
        <Box>
          <CommonHeader title={"Raise An Issue"}>
            <CustomBottom
              hoverColor={"#C10404"}
              style={{ backgroundColor: "#C10404", gap: 10 }}
              onClick={handleCloseDialog}
            >
              Cancel
            </CustomBottom>
          </CommonHeader>
          <CustomTextInput
            labelStyle={{ marginTop: "2rem" }}
            label={"Remarks"}
            values={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder={"Type Here....."}
            multiline={2}
            rows={3}
          />
          <CustomBottom
            style={{
              marginTop: "2rem",
              width: "25%",
              "@media(max-width: 600px)": {
                width: "100%",
              },
            }}
            onClick={() => handleSubmit(params?.row?._id)}
            loading={loading}
          >
            Submit
          </CustomBottom>
        </Box>
      </ConfirmDialog>
    </Box>
  );
};
