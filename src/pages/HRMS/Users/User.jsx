import React, { useEffect, useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Card } from "../../../components/HrManagements/Card";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Progreessbar } from "../../../components/HrManagements/ProgressBar";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { Menu } from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import { MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { statusObj, userTypes } from "../../../utils/menuItems";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { toast } from "react-toastify";
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const statusColor = {
  new: "#FFE500",
  pending: "#0095FF",
  approved: "#4ABC04",
  rejected: "#7E0404",
};

export const User = () => {
  const navigate = useNavigate();
  const [openExpired, setOpenExpired] = useState(false);
  const [expiredId, setExpiredId] = useState("");

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [remark, setRemark] = useState("");

  const handleAddUser = () => {
    navigate("/HrManagement/addUser");
  };

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsUser}?page=${paginationModel?.page + 1}`
        );
        setRows(data?.data);
        setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setLoading(false);
    };

    getUsers();
  }, [paginationModel?.page]);

  const handleExpired = (id) => {
    setExpiredId(id);
    setOpenExpired((prevState) => !prevState);
  };

  const columns = [
    {
      field: "name",
      headerName: "Employee Name",
      minWidth: 200,
      flex: 1,
    },
    {
      field: "customId",
      headerName: "ID",
      minWidth: 100,
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email Address",
      minWidth: 100,
      flex: 1,
    },

    // {
    //   field: "mobile",
    //   headerName: "Mobile No.",
    //   minWidth: 100,
    //   flex: 1,
    // },
    {
      field: "role",
      headerName: "Role",
      valueGetter: (params) => userTypes[params?.row?.role],
      minWidth: 100,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      renderCell: (params) => {
        let status = params?.row?.status || "";
        // let expire = params?.row?.isExpire || "";
        return (
          <Typography
            // onClick={() => (expire ? handleExpired(params.row._id) : undefined)}
            color={statusColor[status]}
          >
            {status}
            {/* {expire && (
              <span
                style={{
                  
                  fontSize: 13,
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >{` (Expired)`}</span>
            )} */}
          </Typography>
        );
      },
      minWidth: 200,
      flex: 1,
    },
    {
      field: "invitation",
      headerName: "Invitation",
      renderCell: (params) => {
        const isInvited = params.row.isInvited;
        let expire = params?.row?.isExpire || "";
        return (
          <Box sx={{display: "flex", gap:1, alignItems: 'center'}}>
            <Button
              variant="outlined"
              size="small"
              onClick={() =>
                isInvited ? handleExpired(params.row._id) : undefined
              }
            >
              {isInvited ? "Re-Invite" : "Invite"}
            </Button>
            {expire &&<FiberManualRecordIcon fontSize={"8"} sx={{color: "red",}}/>}
          </Box>
        );
      },
      minWidth: 150,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => <More {...params} />,
      sortable: false,
      minWidth: 50,
      flex: 1,
    },
  ];

  const handleChange = (e) => {
    setRemark(e.target.value);
  };

  const handleSubmit = async () => {
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.sendInvitation}/${expiredId}`,
        { remark }
      );
      console.log("data", data);
      toast.success(data?.message);
      // navigate
      // handleExpired()
      setPaginationModel({
        page: 0,
        pageSize: 10,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <CommonHeader title={"Welcome Jason Porter!"} style={{ padding: 2 }}>
          <CustomBottom onClick={handleAddUser} style={{ width: "12%" }}>
            Add User
          </CustomBottom>
        </CommonHeader>
        <Box sx={{ width: "100%", marginTop: "1rem", p: 2 }}>
          <Grid container rowSpacing={2} columnSpacing={4}>
            <Grid item xs={12} sm={6} md={6}>
              <CustomBox style={{ border: "none" }}>
                <Box>
                  <CustomGraph
                    graphTitle={"Total Employees"}
                    legendPosition={"bottom"}
                    pieHeight={140}
                    labels={["TOTAL", "APPROVED", "REJECTED", "PENDING"]}
                    colors={["#CDE7FF", "#FF5733", "#33FF57", "#5733FF"]}
                    series={[100, 30, 20, 40]}
                  />
                </Box>
              </CustomBox>
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card employeeNum={"150"} type={"Total Employees"} />
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card employeeNum={"09"} type={"Employees on Leave"} />
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card employeeNum={"09"} type={"Employees Absent"} />
            </Grid>
          </Grid>
        </Box>
        <HrBasicTable
          columns={columns}
          rows={rows}
          showDateFilter={false}
          title="Employees"
          getRowId={(row) => row._id}
          rowCountState={rowCountState}
          paginationModel={paginationModel}
          setPaginationModel={setPaginationModel}
          loading={loading}
        />
      </Box>
      <ConfirmDialog open={openExpired}>
        <CommonHeader title={"Link Expired"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleExpired()}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <CustomTextInput
          labelStyle={{ marginTop: "2rem" }}
          label={"Remarks"}
          placeholder={"Type Here....."}
          multiline={2}
          value={remark}
          onChange={handleChange}
          rows={3}
        />
        <CustomBottom
          style={{ marginTop: "2rem", width: "40%" }}
          onClick={handleSubmit}
        >
          Resend Form
        </CustomBottom>
      </ConfirmDialog>
    </>
  );
};

const More = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <MoreVert sx={{ cursor: "pointer" }} onClick={handleClick} />
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <Link to={`/HrManagement/userDetails/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
      </Menu>
    </>
  );
};
