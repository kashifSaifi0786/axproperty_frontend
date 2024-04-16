import React, { useEffect, useState } from "react";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
// import { Card } from "../../../components/HrManagements/Card";
// import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { Menu } from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import { MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { userTypes } from "../../../utils/menuItems";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
// import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { toast } from "react-toastify";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { HrmsStatusObj } from "../../../utils/menuItems";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { statusColor } from "../../../utils/menuItems";
import TotalEmp from "../../../components/HrManagements/TotalEmp";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomGraph from "../../../components/HrManagements/CustomGraph";

const User = () => {
  const navigate = useNavigate();
  const [openExpired, setOpenExpired] = useState(false);
  const [expiredId, setExpiredId] = useState("");
  const [userDashboardData, setUserDashboardData] = useState({});

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCountState, setRowCountState] = useState(0);
  const [remark, setRemark] = useState("");
  const [search, setSearch] = useState("");

  const handleAddUser = () => {
    navigate("/HrManagement/addUser");
  };

  const getUsers = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.hrmsUser}`,
        {
          params: {
            page: paginationModel?.page + 1,
            search,
          },
        }
      );
      setRows(data?.data);
      setRowCountState((prev) => data?.pagination?.totalItem ?? prev);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getUsers();
  }, [paginationModel?.page]);

  useEffect(() => {
    const myTimeout = setTimeout(getUsers, 1000);

    return () => {
      clearTimeout(myTimeout);
    };
  }, [search]);

  const handleExpired = (id) => {
    setExpiredId(id);
    setOpenExpired((prevState) => !prevState);
  };

  const handleSearchChange = (v) => {
    setSearch(v);
    setPaginationModel(state => ({...state, page: 0}))
  }


  const columns = [
    {
      field: "name",
      headerName: "Employee Name",
      minWidth: 150,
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
      minWidth: 200,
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
            {HrmsStatusObj[status]}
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
      minWidth: 100,
      flex: 1,
    },
    {
      field: "invitation",
      headerName: "Invitation",
      renderCell: (params) => {
        const isInvited = params.row.isInvited;
        let expire = params?.row?.isExpire || "";
        return (
          <>
            {params?.row?.status === "approved" ? (
            
             <Box sx={{display: "flex", marginLeft: "25px"}}>
             <CheckCircleIcon
                sx={{ color: "green", width: "25px", height: "25px" }}
              />
             </Box>
            ) : (
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() =>
                    isInvited ? handleExpired(params.row._id) : undefined
                  }
                >
                  {isInvited ? "Re-Invite" : "Invite"}
                </Button>
                {expire && (
                  <FiberManualRecordIcon fontSize={"8"} sx={{ color: "red" }} />
                )}
              </Box>
            )}
          </>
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
      setLoading(true);
      const { data } = await API_AXIOS.post(
        `${Apis.sendInvitation}/${expiredId}`,
        { remark }
      );
      toast.success(data?.message);
      setOpenExpired(false);
      setPaginationModel({
        page: 0,
        pageSize: 10,
      });
    } catch (err) {
      toast.error(err?.response?.date);
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    const getUserData = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsUserDasbordData}`);
        setUserDashboardData(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getUserData();
  }, []);

  
  return (
    <>
      <Box sx={{ width: "100%" }}>
        <CommonHeader
          title={"Welcome Jason Porter!"}
          style={{ borderBottom: "none !important" }}
        >
          <CustomBottom onClick={handleAddUser} style={{ width: "12%" }}>
            Add User
          </CustomBottom>
        </CommonHeader>
        {/* <Box sx={{ width: "100%", marginTop: "2rem" }}>
          <Grid container rowSpacing={2} columnSpacing={4}>
            <Grid item xs={12} sm={6} md={6}>
              <CustomBox style={{ border: "none" }}>
                <CustomGraph
                  graphTitle={"Total Employees"}
                  legendPosition={"right"}
                  pieHeight={"100%"}
                  // labels={Object?.keys(userDashboardData || {})}
                  labels={['Total', 'Approved', 'Rejected', 'Pending', 'New']}
                  colors={[
                    "#CDE7FF",
                    "#33FF57",
                    "#FF5733",
                    "#5733FF",
                    "#FFE500",
                  ]}
                  series={[
                    userDashboardData?.total || 0,
                    userDashboardData?.approved || 0,
                    userDashboardData?.rejected || 0,
                    userDashboardData?.pending || 0,
                    userDashboardData?.new || 0,

                  ]}
                />
              </CustomBox>
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card
                style={{ padding: "65px 32px", "@media(max-width: 600px)": {padding: "30px 32px"} }}
                employeeNum={userDashboardData?.total || 0}
                type={"Total Employees"}
              />
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card
                style={{ padding: "65px 32px","@media(max-width: 600px)": {padding: "30px 32px"} }}
                employeeNum={userDashboardData?.leave || 0}
                type={"Employees on Leave"}
              />
            </Grid>
            <Grid item xs={6} sm={3.5} md={2}>
              <Card
                style={{ padding: "65px 32px","@media(max-width: 600px)": {padding: "30px 32px"} }}
                employeeNum={userDashboardData?.absent || 0}
                type={"Employees Absent"}
              />
            </Grid>
          </Grid>
        </Box> */}
        <TotalEmp />
        <HrBasicTable
          columns={columns}
          rows={rows}
          showDateFilter={false}
          title="Employees"
          getRowId={(row) => row._id}
          rowCountState={rowCountState}
          paginationModel={paginationModel}
          setPaginationModel={setPaginationModel}
          handleSearchChange={handleSearchChange}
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
          loading={loading}
        >
          Resend Form
        </CustomBottom>
      </ConfirmDialog>
    </>
  );
};

export default User;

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
