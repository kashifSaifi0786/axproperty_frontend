import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate } from "../../../utils/commonMethods";
import { formatTime } from "../../../utils/commonMethods";

const columns = [
  {
    field: "createdAt",
    headerName: "Date",
    valueGetter: (params) => `${formatDate(params.row.createdAt)}`,
    minWidth: 50,
    flex: 1,
  },
  {
    field: "punchedIn",
    headerName: "Punch-In",
    valueGetter: (params) => `${formatTime(params.row.punchedIn)}`,

    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedOut",
    headerName: "Punch-Out",
    valueGetter: (params) => {
      const status = params.row.status;
      if (status === "leave") {
        return "Leave";
      } else if (status === "absent") {
        return "Absent";
      } else {
        return `${formatTime(params.row.punchedOut)}`;
      }
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    minWidth: 100,
    flex: 1,
   
  },

  {
    field: "remark",
    headerName: "Remark",
    minWidth: 200,
    flex: 1,
  },
  {
    field: "raise",
    headerName: "",
    minWidth: 100,
    renderCell: (params) => (
      <Link style={{ color: "#FFC857" }}>Raise-Issues</Link>
    ),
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

// const rows = [
//   {
//     id: 1,
//     date: "1/4/2024",
//     punch_In: "10:10 am",
//     punch_Out: "7:00 pm",
//     status: "Present",
//     remark: "It is a long stablished",
//     raise: "Raise Issues",
//     action: "View",
//   },
//   {
//     id: 2,
//     date: "1/4/2024",
//     punch_In: "10:10 am",
//     punch_Out: "7:00 pm",
//     status: "Present",
//     remark: "It is a long stablished",
//     raise: "Raise Issues",
//     action: "View",
//   },
//   {
//     id: 3,
//     date: "1/4/2024",
//     punch_In: "10:10 am",
//     punch_Out: "7:00 pm",
//     status: "Present",
//     remark: "It is a long stablished",
//     raise: "Raise Issues",
//     action: "View",
//   },
//   {
//     id: 4,
//     date: "1/4/2024",
//     punch_In: "10:10 am",
//     punch_Out: "7:00 pm",
//     status: "Present",
//     remark: "It is a long stablished",
//     raise: "Raise Issues",
//     action: "View",
//   },
// ];

export const AgentAttendence = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getAttendance}?page=${paginationModel?.page + 1}`
        );
        setRows(data?.data);
        setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setLoading(false);
    };

    getUsers();
  }, [paginationModel?.page]);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          "@media(max-width: 600px)": {
            justifyContent: "center",
          },
        }}
      >
        <Typography
          sx={{
            color: "#222B45",
            fontSize: "1.5rem",
            fontWeight: "600",
            width: "fit-content",
          }}
        >
          Welcome Jason Porter!
        </Typography>
      </Box>
      <HrBasicTable
        columns={columns}
        rows={rows}
        title="March,24"
        getRowId={(row) => row._id}
        rowCountState={rowCountState}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        loading={loading}
      />
    </>
  );
};

const More = (params) => {
  return (
    <>
      <Link
        to={`/HrManagement/attendenceDetails/${params.row.id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
