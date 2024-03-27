import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomGraph from "../../../components/HrManagements/CustomGraph";
import { Card } from "../../../components/HrManagements/Card";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { useNavigate } from "react-router-dom";

export const AllAgentLeave = () => {
    const navigate = useNavigate()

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
                labels={["ALL", "APPROVED", "PENDING", "REJECTED"]}
                colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FF0000"]}
                series={[100, 20, 40, 40]}
              />
            </CustomBox>
          </Grid>
          <Grid item xs={12} sm={12} md={3}>
            <Box sx={{display: "flex", flexDirection: "column", gap: 1}}>
              <Card employeeNum={"18"} type={"Total Leaves"}  style={{padding: "6px"}}/>
              <Card employeeNum={"03"} type={"Used Leave"} style={{padding: "6px"}} />
              <Card employeeNum={"15"} type={"Unused Leave"}  style={{padding: "6px"}}/>
            </Box>
          </Grid>
          <Grid item xs={12} md={4.5}>
            <CustomBox style={{ border: "1px solid #cfcecb" }}>
              <CustomGraph
                graphTitle={"Attendence"}
                labels={["TOTAL", "PRESENT", "ON LEAVE", "HALF DAY", "ABSENT"]}
                colors={["#CDE7FF", "#FF5733", "#33FF57", "#5733FF", "black"]}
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
    </Box>
  );
};
