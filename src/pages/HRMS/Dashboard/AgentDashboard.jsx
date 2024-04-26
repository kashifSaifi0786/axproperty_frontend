import React, { useMemo, useState } from "react";
import { Box, Grid } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import { Card } from "../../../components/HrManagements/Card";
import RemotePunch from "../../../components/HrManagements/RemotePunch";
import AttendanceGraph from "../../../components/HrManagements/AttendanceGraph";
import LeaveGraph from "../../../components/HrManagements/LeaveGraph";
import { useSelector } from "react-redux";
import { useGetCreditLeavesQuery } from "../../../store/services/creditLeavesData";

export const AgentDashboard = () => {
  const { auth } = useSelector((state) => state.auth);
  const [openCheck, setOpenCheck] = useState({
    openCheck_in: false,
    openCheck_out: false,
  });

  const { data } = useGetCreditLeavesQuery();

  const handleCheck = (type) => {
    setOpenCheck((prevState) => ({
      ...prevState,
      [type]: !prevState[type],
    }));
  };

  const isAllowedRole = useMemo(() => {
    const allowedRoles = ["agent", "manager", "assistant_manager", "team_lead"];
    return allowedRoles.includes(auth?.role);
  }, [auth?.role]);

  return (
    <Box>
      <CommonHeader
        title={`Welcome ${auth?.name} ${auth?.lastName || ""}`}
        style={{
          borderBottom: "none",

          "@media(max-width: 600px)": {
            fontSize: "12px",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
          },
        }}
      >
        {isAllowedRole && (
          <Box
            sx={{
              display: "flex",
              gap: 2,
              "@media(max-widht: 600px)": {
                gap: 1,
              },
            }}
          >
            <CustomBottom
              onClick={() => handleCheck("openCheck_in")}
              style={{
                p: "1px 15px",
                "@media(max-width: 600px)": {
                  p: "1px 10px",
                },
              }}
            >
              Check-In
            </CustomBottom>
            <CustomBottom
              onClick={() => handleCheck("openCheck_out")}
              style={{
                p: "1px 15px",
                "@media(max-width: 600px)": {
                  p: "1px 10px",
                },
              }}
            >
              Check-out
            </CustomBottom>
          </Box>
        )}
      </CommonHeader>
      {auth?.role === "agent" && (
        <Grid container rowSpacing={2} columnSpacing={2} mt={2}>
          {/* <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"300"} type={"Total Working Days"} />
        </Grid>
        <Grid item xs={6} sm={3} md={2.4}>
          <Card employeeNum={"03"} type={"Public Holidays"} />
        </Grid> */}
          <Grid item xs={6} sm={4} md={4}>
            <Card
              employeeNum={data?.totalLeaves || "0"}
              type={"Total Leaves"}
              style={{
                "@media(max-width: 6000px)": {
                  padding: "9px",
                },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={4}>
            <Card
              employeeNum={data?.usedLeaves || "0"}
              type={"Used Leave"}
              style={{
                "@media(max-width: 6000px)": {
                  padding: "9px",
                },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={4}>
            <Card
              employeeNum={data?.unusedLeaves || "0"}
              type={"Unused Leave"}
              style={{
                "@media(max-width: 6000px)": {
                  padding: "9px",
                },
              }}
            />
          </Grid>
        </Grid>
      )}

      {auth?.role === "agent" && (
        <Box sx={{ marginTop: "2rem" }}>
          <Grid container rowSpacing={2} columnSpacing={2}>
            {/* <Grid item xs={12} md={3.5}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                graphTitle={"Working Days"}
                legendPosition={"bottom"}
                pieHeight={"100%"}
                labels={["All", "WORKING DAYS", "PUBLIC HOLIDAYS"]}
                colors={["#CDE7FF", "#4ABC04", "#FF0000"]}
                series={[60, 40, 20]}
              />
            </CustomBox>
          </Grid> */}
            <Grid item xs={12} md={6}>
              <LeaveGraph title={"Total Leaves"} />
            </Grid>
            <Grid item xs={12} md={6}>
              <AttendanceGraph />
            </Grid>
          </Grid>
        </Box>
      )}
      {/*Check in */}
      <ConfirmDialog
        open={openCheck.openCheck_in}
        handleClose={() => handleCheck("openCheck_in")}
      >
        <CommonHeader title={"Check-In"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_in")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <RemotePunch openCheck={openCheck} />
      </ConfirmDialog>
      {/*Check Out */}
      <ConfirmDialog
        open={openCheck.openCheck_out}
        handleClose={() => handleCheck("openCheck_out")}
      >
        <CommonHeader title={"Check-Out"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleCheck("openCheck_out")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <RemotePunch openCheck={openCheck} />
      </ConfirmDialog>
    </Box>
  );
};
