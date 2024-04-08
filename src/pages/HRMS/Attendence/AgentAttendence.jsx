import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link } from "react-router-dom";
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

const statusColor = {
  present: "#4ABC04",
  absent: "#FF0000",
  leave: "#0095FF"
  
};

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
    valueGetter: (params) => {
      const status = params.row.status;
      if (status === "leave") {
        return "Leave";
      } else if (status === "absent") {
        return "Absent";
      } else {
        return `${formatTime(params.row.punchedIn)}`;
      }
    },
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
    field: "remark",
    headerName: "Remark",
    minWidth: 200,
    flex: 1,
  },
  {
    field: "raise",
    headerName: "",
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




export const AgentAttendence = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);

  useEffect(() => {
    const getAttendance = async () => {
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

    getAttendance();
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
        title={<TitleWithIcon />}
        exportHide={false}
        getRowId={(row) => row._id}
        rowCountState={rowCountState}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        loading={loading}
      />
    </>
  );
};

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
  const [remarks, setRemarks] = useState("")
  const handleOpenDialog = (id) => {
    setOpenDialog(true);
  };

  const handleCloseDialog = (id) => {
    setOpenDialog(false);
  };

  const handleSubmit =  async(id)=>{
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.hrmsRaiseIssues}/${id}`, {remarks}
      );

      toast.success(data?.message)
      
    } catch (error) {
      toast.error(error?.response?.data)
      console.error("Error fetching data:", error);
    }
   
  }

  return (
    <>
      <Link
        onClick={() => handleOpenDialog(params?.row?._id)}
        style={{ color: "#FFC857", cursor: "pointer" }}
      >
        Raise_Issues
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
            onChange={(e)  => setRemarks(e.target.value)}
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
            onClick={() =>handleSubmit(params?.row?._id)}
          >
            Submit
          </CustomBottom>
        </Box>
      </ConfirmDialog>
    </>
  );
};
