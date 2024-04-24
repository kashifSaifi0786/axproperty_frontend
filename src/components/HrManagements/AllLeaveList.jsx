import React, { useState, useEffect } from "react";
// import { Typography } from "@mui/material";
import HrBasicTable from "./HrBasicTable";
import { Link } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
// import { formatDate } from "../../utils/commonMethods";
// import { HrmsStatusObj } from "../../utils/menuItems";
// import { statusColor } from "../../utils/menuItems";
import { columns } from "../../pages/HRMS/Leaves/AllLeaveList";


// export const columns = [
//   {
//     field: "name",
//     headerName: "Employee Name",
//     minWidth: 200,
//     flex: 1,
//   },

//   {
//     field: "createdAt",
//     headerName: "Applied Date",
//     valueGetter: (params) => `${formatDate(params?.row?.createdAt)}`,
//     minWidth: 150,
//     flex: 1,
//   },
//   {
//     field: "remarks",
//     headerName: "Remarks",
//     minWidth: 250,
//     flex: 1,
//   },

//   {
//     field: "days",
//     headerName: "Leave Days",
//     minWidth: 100,
//     flex: 1,
//   },

//   {
//     field: "status",
//     headerName: "Status",
//     minWidth: 100,
//     renderCell: (params) => {
//       const status = [params?.row?.status] || "";
//       return (
//         <Typography color={statusColor[status]}>
//           {HrmsStatusObj[status]}
//         </Typography>
//       );
//     },
//     flex: 1,
//   },
//   {
//     field: "action",
//     headerName: "Action",
//     renderCell: (params) => <More {...params} />,
//     sortable: false,
//     minWidth: 100,
//     flex: 1,
//   },
// ];

const AllLeaveList = ({ title }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [search, setSearch] = useState("");

  const getLeave = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.hrmsLeave}`, {
        params: {
          page: paginationModel?.page + 1,
          search,
        },
      });
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getLeave();
  }, [paginationModel?.page]);

  useEffect(() => {
      const myTimeout = setTimeout(async () => {
        await getLeave();
      }, 1000);
      return () => {
        clearTimeout(myTimeout);
      };
  }, [search]);

  const handleSearch = (v) => {
    setSearch(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <HrBasicTable
      style={{ marginTop: "2rem !important" }}
      columns={columns}
      rows={rows}
      showDateFilter={false}
      title={title}
      getRowId={(row) => row._id}
      rowCountState={rowCountState}
      paginationModel={paginationModel}
      setPaginationModel={setPaginationModel}
      handleSearchChange={(v) => handleSearch(v)}
      loading={loading}
    />
  );
};
export default AllLeaveList;
const More = (params) => {
  return (
    <>
      <Link
        to={`/HrManagement/leaveDetails/${params.row._id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
