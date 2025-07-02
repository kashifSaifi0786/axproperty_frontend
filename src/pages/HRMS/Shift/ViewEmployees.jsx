import React, { useState, useEffect } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Box, Typography } from "@mui/material";
import ServerTable from "../../../components/ServerTable";
import Apis from "../../../utils/apis";
import { updateSearchParams } from "../../../utils/commonMethods";
import { API_AXIOS } from "../../../http/interceptor";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";

const ViewEmployees = ({ title }) => {
  const { id } = useParams();
  const navigate = useNavigate();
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
  const [subtitle, setSubtitle] = useState("");
  const handleBack = () => {
    window.history.back();
  };

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };
  const handleScheduleInterview = () => {
    navigate("/HrManagement/addShift");
  };
  const handleAssignInterview = () => {
    navigate("/HrManagement/assignShift");
  };
  const getInterview = async () => {
    setLoading(true);
    const limit = paginationModel?.pageSize || 20;
    try {
      const { data } = await API_AXIOS.get(`${Apis.allUsers(id)}`, {
        params: {
          page: paginationModel?.page + 1,
          limit,
          search,
        },
      });
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      const shift = data?.shift;
      if (shift?.name && shift?.startTime && shift?.endTime) {
        setSubtitle(`${shift.name} (${shift.startTime} - ${shift.endTime})`);
      } else {
        setSubtitle("Shift details not available");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getInterview();
  }, [paginationModel?.page]);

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
  const [_id, setId] = useState(null);

  const columns = [
    {
      field: "name",
      headerName: "Employee Name",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params?.row?.name || "",
    },
    {
      field: "empCode",
      headerName: "Employee Code",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params?.row?.empCode || "",
    },
    {
      field: "email",
      headerName: "Email Address",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params?.row?.email || "",
    },
    {
      field: "department",
      headerName: "Department",
      minWidth: 150,
      flex: 1,
      valueGetter: (params) => params?.row?.department?.name || "",
    },
  ];

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <BackBox onClick={handleBack} />
        <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
            >
              Shift
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <CustomBottom
                //   style={{ width: "18%" }}
                onClick={handleScheduleInterview}
              >
                Add Shift
              </CustomBottom>
              <CustomBottom
                //   style={{ width: "18%" }}
                onClick={handleAssignInterview}
              >
                Assign Shift
              </CustomBottom>
            </Box>
          </Box>
        </CustomBox>
        <Box
          sx={{
            marginTop: "2rem",
          }}
        >
          <ServerTable
            title="Shift of Employees"
            subtitle={subtitle}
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
            onSearchChange={(v) => setSearchValue(v)}
            loading={loading}
            checkboxSelection={false}
          />
        </Box>
      </Box>
    </>
  );
};
export default ViewEmployees;
