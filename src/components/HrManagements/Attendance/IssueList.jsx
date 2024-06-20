import { Box } from "@mui/material";
import {
  AttAction,
  attColumns,
} from "../../../pages/HRMS/Attendence/Attendance";
import { useEffect, useState } from "react";
import HrBasicTable from "../HrBasicTable";
import { useGetAttendaceDataQuery } from "../../../store/services/attendance";
import ExportModule from "./ExportModul";

const IssueList = () => {
  const [issueSearch, setIssueSearch] = useState("");
  const [issueStartDate, setIssueStartDate] = useState("");
  const [issueEndDate, setIssueEndDate] = useState("");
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
