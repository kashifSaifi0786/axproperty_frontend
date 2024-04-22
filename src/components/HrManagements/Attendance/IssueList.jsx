import { Box } from "@mui/material";
import {
  AttAction,
  attColumns,
} from "../../../pages/HRMS/Attendence/Attendance";
import { useEffect, useState } from "react";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import HrBasicTable from "../HrBasicTable";

const IssueList = () => {
  const [issueData, setIssueData] = useState([]);
  const [issueSearch, setIssueSearch] = useState("");
  const [issueCountState, setIssueCountState] = useState(0);
  const [issueLoading, setIssueLoading] = useState(false);
  const [issueStartDate, setIssueStartDate] = useState(null);
  const [issueEndDate, setIssueEndDate] = useState(null);
  const [issuePaginationModel, setIssuePaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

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

  const getIssueData = async () => {
    setIssueLoading(true);
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.getAttendance}`,

        {
          params: {
            page: issuePaginationModel?.page + 1,
            issue: true,
            search: issueSearch,
            startDate: issueStartDate ?? "",
            endDate: issueEndDate ?? "",
          },
        }
      );
      setIssueData(data?.data);
      setIssueCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setIssueLoading(false);
  };

  useEffect(() => {
    getIssueData();
  }, [issuePaginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(getIssueData, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [issueSearch, issueStartDate, issueEndDate]);

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <HrBasicTable
      columns={issueColumns}
      rows={issueData}
      title="Issues"
      getRowId={(row) => row._id}
      rowCountState={issueCountState}
      paginationModel={issuePaginationModel}
      setPaginationModel={setIssuePaginationModel}
      handleSearchChange={(v) =>
        handleSearchChange(v, setIssueSearch, setIssuePaginationModel)
      }
      setStartDate={(v) =>
        handleSearchChange(v, setIssueStartDate, setIssuePaginationModel)
      }
      setEndDate={(v) =>
        handleSearchChange(v, setIssueEndDate, setIssuePaginationModel)
      }
      loading={issueLoading}
    />
  );
};

export default IssueList;
