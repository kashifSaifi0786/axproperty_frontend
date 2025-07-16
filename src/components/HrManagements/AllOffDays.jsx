import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Box } from "@mui/material";
import { useSelector } from "react-redux";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { updateSearchParams } from "../../utils/commonMethods";
import ServerTable from "../ServerTable";
import BasicSelect from "../BasicSelect";
import { toast } from "react-toastify";
import { userTypes } from "../../utils/menuItems";
import HrBasicTable from "./HrBasicTable";

const AllOffDays = ({ title }) => {
  const { auth } = useSelector((state) => state.auth);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [rowCountState, setRowCountState] = useState(0);
  const [search, setSearch] = useState("");
  const [viewType, setViewType] = useState("departments");

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };

  const getInterview = async () => {
    setLoading(true);
    const limit = paginationModel?.pageSize || 10;

    let url =
      viewType === "users" ? Apis.getUsersOffDays : Apis.getDepartmentsOffDays;

    try {
      const { data } = await API_AXIOS.get(url, {
        params: {
          page: paginationModel?.page + 1,
          limit,
          search,
        },
      });
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getInterview();
  }, [viewType, paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(async () => {
      await getInterview();
    }, 1000);
    return () => {
      clearTimeout(myTimeout);
    };
  }, [search]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setSearch(searchValue);
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);

  const departmentColumns = [
    { field: "name", headerName: "Department Name", minWidth: 150, flex: 1 },
    {
      field: "offDays",
      headerName: "Off Days",
      minWidth: 200,
      flex: 1,
      renderCell: (params) => {
        const offDays = params.row?.offDays;

        if (!offDays) return " ";

        if (offDays.type === "custom") {
          if (!offDays.customDays || offDays.customDays.length === 0)
            return " ";
          return offDays.customDays
            .map((item) => `${item.week} ${item.day}`)
            .join(", ");
        }

        if (offDays.type === "every") {
          if (!offDays.days || offDays.days.length === 0) return " ";
          return offDays.days.join(", ");
        }

        return " ";
      },
    },
    {
      field: "employeeCount",
      headerName: "No. Of Employees",
      minWidth: 150,
      flex: 1,
    },
  ];

  const userColumns = [
    {
      field: "name",
      headerName: "Employee Name",
      renderCell: (params) => {
        const name = params.row?.name || "-";
        const roleKey = params.row?.role;
        const roleLabel = userTypes[roleKey] || roleKey || "";
        return `${name}${roleLabel ? ` (${roleLabel})` : ""}`;
      },
      minWidth: 150,
      flex: 1,
    },
    { field: "empCode", headerName: "Employee Code", minWidth: 150, flex: 1 },
    {
      field: "offDays",
      headerName: "Off Days",
      minWidth: 250,
      flex: 1,
      renderCell: (params) => {
        const userOffDays = params.row?.offDays || {};
        const deptOffDays = params.row?.department?.offDays || {};

        const getOffDaysText = (offDays) => {
          if (!offDays || !offDays.type) return null;

          if (
            offDays.type === "custom" &&
            Array.isArray(offDays.customDays) &&
            offDays.customDays.length > 0
          ) {
            return offDays.customDays
              .map((item) => `${item.week} ${item.day}`)
              .join(", ");
          }

          if (
            offDays.type === "every" &&
            Array.isArray(offDays.days) &&
            offDays.days.length > 0
          ) {
            return offDays.days.join(", ");
          }

          return null;
        };

        const result =
          getOffDaysText(userOffDays) || getOffDaysText(deptOffDays) || " ";

        return result;
      },
    },
  ];

  const columns = viewType === "users" ? userColumns : departmentColumns;

  return (
    <>
      <Box
        sx={{
          marginTop: "2rem",
        }}
      >
        <HrBasicTable
          title="Off Days"
          columns={columns}
          rows={rows}
          getRowId={(row) => row._id}
          rowCountState={rowCountState}
          paginationModel={paginationModel}
          setPaginationModel={(newModel) => {
            updateSearchParams(setSearchParams, { page: newModel.page });
            setPaginationModel(newModel);
          }}
          onRowSelectionModelChange={(newRowSelectionModel) => {
            setRowSelectionModel(newRowSelectionModel);
          }}
          rowSelectionModel={rowSelectionModel}
          handleSearchChange={(v) => setSearchValue(v)}
          loading={loading}
          showDateFilter={false}
          exportHide
          customButtons={
            <BasicSelect
              name="viewType"
              value={viewType}
              label="Select"
              size="small"
              items={[
                { label: "Users", value: "users" },
                { label: "Departments", value: "departments" },
              ]}
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 200,
                  },
                },
              }}
              handleChange={(e) => setViewType(e.target.value)}
            />
          }
        />
      </Box>
    </>
  );
};
export default AllOffDays;
