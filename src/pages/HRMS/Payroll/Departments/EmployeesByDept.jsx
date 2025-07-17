import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import DepartmentHeader from "../../../../components/HrManagements/Payroll/Department/DepartmentHeader";
import { Box } from "@mui/material";
import HrBasicTable from "../../../../components/HrManagements/HrBasicTable";
import { useGetEmployeesByDeptQuery } from "../../../../store/services/department";

const columns = [
  {
    field: "name",
    headerName: "Name",
    minWidth: 150,
    valueGetter: ({ row }) => {
      let { name, lastName } = row;
      return `${name} ${lastName || ""}`;
    },

    flex: 1,
  },
  {
    field: "email",
    headerName: "Email",
    minWidth: 150,

    flex: 1,
  },
  {
    field: "empCode",
    headerName: "Employee Code",
    minWidth: 150,

    flex: 1,
  },
];

const EmployeesByDept = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [search, setSearch] = useState("");

  const { data, isFetching } = useGetEmployeesByDeptQuery({
    page: paginationModel.page,
    limit: paginationModel.pageSize,
    search,
    id,
  });

  const handleSearch = (v) => {
    setSearch(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <Box sx={{ width: "100%" }}>
      <DepartmentHeader />

      <HrBasicTable
        style={{ marginTop: "2rem !important" }}
        columns={columns}
        rows={data?.data || []}
        showDateFilter={false}
        title={data?.department?.name || "Department List"}
        getRowId={(row) => row._id}
        rowCountState={data?.pagination?.totalIttem}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        handleSearchChange={(v) => handleSearch(v)}
        loading={isFetching}
        exportHide
      />
    </Box>
  );
};

export default EmployeesByDept;
