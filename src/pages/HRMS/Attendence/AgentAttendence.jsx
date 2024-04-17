import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link, useParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate } from "../../../utils/commonMethods";
import { formatTime } from "../../../utils/commonMethods";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { toast } from "react-toastify";
import { HrmsStatusObj } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";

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
      if (status === "leave") {
        return <Typography sx={{ color: "#0095FF" }}>Leave</Typography>;
      } else if (status === "absent") {
        return <Typography sx={{ color: "#FF0000" }}>Absent</Typography>;
      } else if (status === "present") {
        return (
          <Typography sx={{ color: "#4ABC04" }}>
            {formatTime(params.row.punchedIn)}
          </Typography>
        );
      } else if (status === "halfDay") {
        return (
          <Typography sx={{ color: "#4ABC04" }}>
            {formatTime(params.row.punchedIn)}
          </Typography>
        );
      }
    },
    minWidth: 100,
    flex: 1,
  },
  {
    field: "punchedOut",
    headerName: "Punch-Out",
    renderCell: (params) => {
      const status = params.row.status;
      if (status === "leave") {
        return <Typography sx={{ color: "#0095FF" }}>Leave</Typography>;
      } else if (status === "absent") {
        return <Typography sx={{ color: "#FF0000" }}>Absent</Typography>;
      } else if (status === "present") {
        return (
          <Typography sx={{ color: "#4ABC04" }}>
            {formatTime(params.row.punchedOut)}
          </Typography>
        );
      } else if (status === "halfDay") {
        return (
          <Typography sx={{ color: "#FF0000" }}>
            {formatTime(params.row.punchedOut)}
          </Typography>
        );
      }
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
    field: "remarks",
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
  const { id } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    getAttendance();
  }, [paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(async () => {
      await getAttendance();
    }, 1000);
    return () => {
      clearTimeout(myTimeout);
    };
  }, [search, startDate, endDate]);

  const handleSearch = (v) => {
    setSearch(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  const getAttendance = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getAttendance}`, {
        params: {
          page: paginationModel?.page + 1,
          userId: id,
          search,
          startDate: startDate ?? "",
          endDate: endDate ?? "",
        },
      });
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  const handleSearchChange = (v, setValue, setPaginationModel) => {
    setValue(v);
    setPaginationModel((state) => ({ ...state, page: 0 }));
  };

  return (
    <>
      {/* <Box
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
      </Box> */}
      <HrBasicTable
        columns={columns}
        rows={rows}
        title={<TitleWithIcon />}
        exportHide={false}
        getRowId={(row) => row._id}
        rowCountState={rowCountState}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        // handleSearchChange={handleSearch}
        handleSearchChange={(v) =>
          handleSearchChange(v, setSearch, setPaginationModel)
        }
        setStartDate={(v) =>
          handleSearchChange(v, setStartDate, setPaginationModel)
        }
        setEndDate={(v) =>
          handleSearchChange(v, setEndDate, setPaginationModel)
        }
        loading={loading}
      />
    </>
  );
};

export default AgentAttendence;

const TitleWithIcon = () => {
  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Typography variant="h6" component="div">
        March,24
      </Typography>
      <CalendarMonthIcon sx={{ color: "black" }} />
    </Box>
  );
};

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
    <>
      <Link
        onClick={() => handleOpenDialog(params?.row?._id)}
        style={{ color: "#FFC857", cursor: "pointer" }}
      >
        Raise Issues
      </Link>
      <ConfirmDialog open={openDialog} onClose={handleCloseDialog}>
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
    </>
  );
};
