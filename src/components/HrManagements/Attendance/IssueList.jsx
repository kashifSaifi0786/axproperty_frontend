import { Box, Typography } from "@mui/material";
import { AttAction } from "../../../pages/HRMS/Attendence/Attendance";
import { useEffect, useState } from "react";
import HrBasicTable from "../HrBasicTable";
import { useGetAttendaceDataQuery } from "../../../store/services/attendance";
import ExportModule from "./ExportModul";
import { formatDate } from "../../../utils/commonMethods";
import {
  HrmsStatusObj,
  statusColor,
  userTypes,
} from "../../../utils/menuItems";
import dayjs from "dayjs";

const IssueList = () => {
    const today = dayjs();
    const isFirstDay = today.date() === 1;
  
    const startDate = isFirstDay
      ? today.subtract(1, "month").startOf("month")
      : today.startOf("month");
  
    const endDate = today;
  const [issueSearch, setIssueSearch] = useState("");
  const [issueStartDate, setIssueStartDate] = useState(startDate);
  const [issueEndDate, setIssueEndDate] = useState(endDate);
  const [search, setSearch] = useState("");
  const [issuePaginationModel, setIssuePaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  const { data, isFetching } = useGetAttendaceDataQuery({
    page: issuePaginationModel.page + 1,
    search,
    startDate: issueStartDate,
    endDate: issueEndDate,
    issue: true,
  });

  const attColumns = [
    {
      field: "name",
      headerName: "Employee Name",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Date",
      minWidth: 100,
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

  const issueColumns = [
    ...attColumns,
    {
      field: "issue",
      headerName: "Issue",
      renderCell: (params) => {
        const resolve = params.row.resolve;
        return (
          <Box sx={{ color: resolve ? "green" : "red" }}>
            {resolve ? "Resolved" : "Not Resolved"}
          </Box>
        );
      },
      minWidth: 100,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => <AttAction {...params} type={"details"} />,
      sortable: false,
      minWidth: 100,
      flex: 1,
    },
  ];

  useEffect(() => {
    const myTimeout = setTimeout(() => {
      setSearch(issueSearch);
    }, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [issueSearch]);

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <HrBasicTable
      columns={issueColumns}
      rows={data?.data || []}
      title="Issues"
      getRowId={(row) => row._id}
      rowCountState={data?.pagination?.totalItem}
      paginationModel={issuePaginationModel}
      setPaginationModel={setIssuePaginationModel}
      exportHide
      customButtons={<ExportModule search={search} issue={true} />}
      handleSearchChange={(v) =>
        handleSearchChange(v, setIssueSearch, setIssuePaginationModel)
      }
      startDate={startDate}
      endDate={endDate}
      setStartDate={(v) =>
        handleSearchChange(v, setIssueStartDate, setIssuePaginationModel)
      }
      setEndDate={(v) =>
        handleSearchChange(v, setIssueEndDate, setIssuePaginationModel)
      }
      loading={isFetching}
    />
  );
};

export default IssueList;
