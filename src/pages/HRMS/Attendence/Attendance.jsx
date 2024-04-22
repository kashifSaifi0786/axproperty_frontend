import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
// import { Grid } from "@mui/material";
// import { CustomBox } from "../../../components/HrManagements/CustomBox";
// import { Card } from "../../../components/HrManagements/Card";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
// import { MoreVert } from "@mui/icons-material";
// import { Menu } from "@mui/material";
import { Link } from "react-router-dom";
// import { MenuItem } from "@mui/material";
// import CustomGraph from "../../../components/HrManagements/CustomGraph";
// import { AgentAttendence } from "./AgentAttendence";
import { useSelector } from "react-redux";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { HrmsStatusObj } from "../../../utils/menuItems";
// import { formatDate } from "../../../utils/commonMethods";
import { punchType } from "../../../utils/menuItems";
import { userTypes } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";
//import TotalEmp from "../../../components/HrManagements/TotalEmp";
import AttDashboardGraph from "../../../components/HrManagements/AttDashboardGraph";
import { formatDate } from "../../../utils/commonMethods";
import IssueList from "../../../components/HrManagements/Attendance/IssueList";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";

//columns
export const attColumns = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "createdAt",
    headerName: "Date",
    minWidth: 50,
    valueGetter: (params) => formatDate(params.row.createdAt),
    flex: 1,
  },
  {
    field: "role",
    headerName: "Role",
    valueGetter: (params) => userTypes[params?.row?.role],
    minWidth: 100,
    flex: 1,
  },
  {
    field: "email",
    headerName: "Email Address",

    minWidth: 150,
    flex: 1,
  },

  {
    field: "mobile",
    headerName: "Mobile No.",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedInType",
    headerName: "Punch Type",
    renderCell: (params) => {
      const punchedInType = [params.row.punchedInType] || "";
      return <Typography>{punchType[punchedInType]}</Typography>;
    },
    minWidth: 150,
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
];

const columns = [
  ...attColumns,
  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <AttAction {...params} />,
    sortable: false,
    minWidth: 50,
    flex: 1,
  },
];

const Attendance = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [attSearch, setAttSearch] = useState("");
  const [attStartDate, setAttStartDate] = useState(null);
  const [attEndDate, setAttEndDate] = useState(null);

  const getAttendance = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getAttendance}`, {
        params: {
          page: paginationModel?.page + 1,
          search: attSearch,
          startDate: attStartDate ?? "",
          endDate: attEndDate ?? "",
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
    getAttendance();
  }, [paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(getAttendance, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [attSearch, attStartDate, attEndDate]);

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <Box sx={{ width: "100%" }}>
      <React.Fragment>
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
            <UserLable />
          </Typography>
        </Box>
        <AttDashboardGraph title={"Today Attdendance"} />
        <HrBasicTable
          columns={columns}
          rows={rows}
          title="Attendance"
          getRowId={(row) => row._id}
          rowCountState={rowCountState}
          paginationModel={paginationModel}
          setPaginationModel={setPaginationModel}
          handleSearchChange={(v) =>
            handleSearchChange(v, setAttSearch, setPaginationModel)
          }
          setStartDate={(v) =>
            handleSearchChange(v, setAttStartDate, setPaginationModel)
          }
          setEndDate={(v) =>
            handleSearchChange(v, setAttEndDate, setPaginationModel)
          }
          loading={loading}
        />
        {/* issue */}
        <IssueList />
      </React.Fragment>
    </Box>
  );
};
export default Attendance;
export const AttAction = (params) => {
  const { user, _id } = params.row;
  const id = params.type === "details" ? _id : user;
  const endpoint =
    params.type === "details" ? "attendenceDetails" : "individualAtt";

  console.log("row", params.row);
  return (
    <>
      <Link
        to={`/HrManagement/${endpoint}/${id}`}
        style={{ textDecoration: "none", color: "#FFC857" }}
      >
        View
      </Link>
    </>
  );
};
