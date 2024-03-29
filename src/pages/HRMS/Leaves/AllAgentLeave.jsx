import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { Card } from "../../../components/HrManagements/Card";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { Link, useNavigate } from "react-router-dom";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";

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

export const AllAgentLeave = () => {
  const navigate = useNavigate();

  const handleLeaveApply = () => {
    navigate("/HrManagement/addLeave");
  };

  return (
    <Box>
      <CommonHeader title={"Welcome Jason Porter!"} style={{ padding: 2 }} />
      <Box sx={{ marginTop: "2rem" }}>
        <Grid container rowSpacing={2} columnSpacing={4}>
          <Grid item xs={12} md={4.5}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                graphTitle={"Total Leaves"}
                legendPosition={"right"}
                labels={["ALL", "APPROVED", "PENDING", "REJECTED"]}
                colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FF0000"]}
                series={[100, 20, 40, 40]}
              />
            </CustomBox>
          </Grid>
          <Grid item xs={4} sm={6} md={3}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Card
                employeeNum={"18"}
                type={"Total Leaves"}
                style={{ padding: "6px" }}
              />
              <Card
                employeeNum={"03"}
                type={"Used Leave"}
                style={{ padding: "6px" }}
              />
              <Card
                employeeNum={"15"}
                type={"Unused Leave"}
                style={{ padding: "6px" }}
              />
            </Box>
          </Grid>
          <Grid item xs={12} md={4.5}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                graphTitle={"Attendence"}
                legendPosition={"right"}
                labels={["TOTAL", "PRESENT", "ON LEAVE", "HALF DAY", "ABSENT"]}
                colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FFE500", "#FF0000"]}
                series={[100, 30, 20, 40, 10]}
              />
            </CustomBox>
          </Grid>
        </Grid>
      </Box>
      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "1rem" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
          >
            Apply For Leave
          </Typography>
          <CustomBottom style={{ width: "18%" }} onClick={handleLeaveApply}>
            Apply Leave
          </CustomBottom>
        </Box>
      </CustomBox>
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
