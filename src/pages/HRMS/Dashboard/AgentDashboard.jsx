import React, { useState } from "react";
import { Box, Card, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link } from "react-router-dom";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import CustomSelect from "../../../components/HrManagements/CustomSelect";

const columns = [
  {
    field: "app_id",
    headerName: "App ID",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "applied_date",
    headerName: "Applied Date",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "submited_to",
    headerName: "Submited To",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "remark",
    headerName: "Remarks",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    renderCell: (params) => {
        const status = params.row.status || "";
        return (
          <Typography
            color={
              status === "Approved"
                ? "#4ABC04"
                : status === "Rejected"
                ? "#FF0000"
               
                : "#64b5f6"
            }
          >
              {status}
          </Typography>
        );
      },
    minWidth: 100,
    flex: 1,
  },

  {
    field: "action",
    headerName: "Action",
    renderCell: (params) => <More {...params} />,
    sortable: false,
    minWidth: 80,
    flex: 1,
  },
];

const rows = [
  {
    id: 1,
    app_id: "002",
    applied_date: "10/10/10",
    submited_to: "manager01",
    remark: "Remarks",
    status: "Approved",
    action: "View",
  },
  {
    id: 2,
    app_id: "003",
    applied_date: "10/10/10",
    submited_to: "manager01",
    remark: "Remarks",
    status: "Rejected",
    action: "View",
  },
  {
    id: 3,
    app_id: "004",
    applied_date: "10/10/10",
    submited_to: "manager01",
    remark: "Remarks",
    status: "Rejected",
    action: "View",
  },
];

export const AgentDashboard = () => {
    const [openCheck, setOpenCheck] = useState({
        openCheck_in: false,
        openCheck_out: false,
    })

    const handleCheck = (type) => {
        setOpenCheck((prevState) => ({
          ...prevState,
          [type]: !prevState[type],
        }));
      };

      const developer = [
        {developer: "developer"}
      ]
    
  return (
    <Box>
      <CommonHeader title={"Welcome Jason Porter!"}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
           
          }}
        >
          <CustomBottom onClick={()=> handleCheck("openCheck_in")}>Check-In</CustomBottom>
          <CustomBottom onClick={()=> handleCheck("openCheck_out")}>Check-out</CustomBottom>
        </Box>
      </CommonHeader>
      <Box sx={{ marginTop: "2rem" }}>
        <Grid container rowSpacing={2} columnSpacing={4}>
          <Grid item xs={6} sm={3} md={2.4}>
            <Card employeeNum={"300"} type={"Total Working Days"} />
          </Grid>
          <Grid item xs={6} sm={3} md={2.4}>
            <Card employeeNum={"03"} type={"Public Holidays"} />
          </Grid>
          <Grid item xs={6} sm={3} md={2.4}>
            <Card employeeNum={"03"} type={"Total Leaves"} />
          </Grid>
          <Grid item xs={6} sm={3} md={2.4}>
            <Card employeeNum={"03"} type={"Used Leave"} />
          </Grid>
          <Grid item xs={6} sm={3} md={2.4}>
            <Card employeeNum={"09"} type={"Unused Leave"} />
          </Grid>
        </Grid>
      </Box>
      <Box sx={{ marginTop: "2rem" }}>
        <Grid container rowSpacing={2} columnSpacing={4}>
          <Grid item xs={12} md={4}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <Typography
                sx={{
                  color: "#000000",
                  fontSize: "20px",
                  fontWeight: "700",
                  borderBottom: "1px solid #463812",
                }}
              >
                Working Days
              </Typography>
              <CustomGraph
                labels={["WORKING DAYS", "PUBLIC HOLIDAYS"]}
                colors={["#CDE7FF", "#4ABC04"]}
                series={[60, 40]}
              />
            </CustomBox>
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <Typography
                sx={{
                  color: "#000000",
                  fontSize: "20px",
                  fontWeight: "700",
                  borderBottom: "1px solid #463812",
                }}
              >
                Total Leaves
              </Typography>
              <CustomGraph
                labels={["TOTAL", "PRESENT", "PENDING", "REJECTED"]}
                colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FF0000"]}
                series={[100, 20, 40, 40]}
              />
            </CustomBox>
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <Typography
                sx={{
                  color: "#000000",
                  fontSize: "20px",
                  fontWeight: "700",
                  borderBottom: "1px solid #463812",
                }}
              >
                Attendance
              </Typography>

              <CustomGraph
                labels={["TOTAL", "PRESENT", "ON LEAVE", "HALF DAY", "ABSENT"]}
                colors={["#CDE7FF", "#FF5733", "#33FF57", "#5733FF", "black"]}
                series={[100, 30, 20, 40, 10]}
              />
            </CustomBox>
          </Grid>
        </Grid>
      </Box>
      <Grid container rowSpacing={2} columnSpacing={2} mt={1}>
        <Grid item xs={12} sm={12} md={12}>
          <HrBasicTable
            columns={columns}
            rows={rows}
            showDateFilter={false}
            onlyHeader={false}
            title="Leave Application Status"
            getRowId={(row) => row.id}
          />
        </Grid>
      </Grid>
      <ConfirmDialog open={openCheck.openCheck_in}>
        <CommonHeader title={"Check-In"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_in")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <CustomSelect
           value={""}
           labelStyle={{marginTop: "1rem"}}
         // name=""
         // handleChange={handleFormChange}
         // handleBlur={handleBlur}
          label="Select Developer"
          items={developer}
        />
        <CustomBottom style={{ marginTop: "2rem", width: "40%" }}>
          Submit
        </CustomBottom>
      </ConfirmDialog>
      <ConfirmDialog open={openCheck.openCheck_out}>
        <CommonHeader title={"Check-Out"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_out")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <CustomSelect
           value={""}
           labelStyle={{marginTop: "1rem"}}
         // name=""
         // handleChange={handleFormChange}
         // handleBlur={handleBlur}
          label="Select Developer"
          items={developer}
        />
        <CustomBottom style={{ marginTop: "2rem", width: "40%" }}>
          Submit
        </CustomBottom>
      </ConfirmDialog>
    </Box>
  );
};

const More = (params) => {
  //console.log("params", params)

  return (
    <>
      <Link to={""} style={{ textDecoration: "none", color: "#FFC857" }}>
        View
      </Link>
    </>
  );
};
