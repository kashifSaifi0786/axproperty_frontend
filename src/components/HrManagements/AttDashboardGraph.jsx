import React, { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import { CustomBox } from "./CustomBox";
import CustomGraph from "./CustomGraph";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { Card } from "./Card";
import { TimeToLeaveSharp } from "@mui/icons-material";

const AttDashboardGraph = ({title}) => {
  const [userAttendanceData, setUserAttendanceData] = useState([]);
  useEffect(() => {
    const getAttData = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsDashboard}`);
        setUserAttendanceData(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getAttData();
  }, []);

  return (
    <Box sx={{ width: "100%", marginTop: "2rem" }}>
      <Grid container rowSpacing={2} columnSpacing={4}>
        <Grid item xs={12} sm={6} md={6}>
          <CustomBox style={{ border: "0.5px solid #EFF4FA", }}>
            <CustomGraph
              graphTitle={title ? title : "Total Employees"}
              legendPosition={"right"}
              pieHeight={"100%"}
              labels={["ALL", "PRESENT", "ABSENT", "LEAVE", "HALFDAY"]}
              // labels={Object?.keys(userAttendanceData || {})}
              colors={["#CDE7FF", "#4ABC04", "#FF0000", "#0095FF", "#FFE500"]}
              series={[
                userAttendanceData?.total || 0,
                userAttendanceData?.present || 0,
                userAttendanceData?.absent || 0,
                userAttendanceData?.leave | 0,
                userAttendanceData?.halfDay || 0,
              ]}
            />
          </CustomBox>
        </Grid>
        <Grid item xs={4} sm={3.5} md={2}>
          <Card
            style={{
              padding: "68px 32px",
              "@media(max-width: 600px)": { padding: "6px 0px" },
            }}
            employeeNum={userAttendanceData?.total || 0}
            type={"Total Employees"}
          />
        </Grid>
        <Grid item xs={4} sm={3.5} md={2}>
          <Card
            style={{
              padding: "68px 32px",
              "@media(max-width: 600px)": { padding: "6px 0px" },
            }}
            employeeNum={userAttendanceData?.leave || 0}
            type={"Employees on Leave"}
          />
        </Grid>
        <Grid item xs={4} sm={3.5} md={2}>
          <Card
            style={{
              padding: "68px 32px",
              "@media(max-width: 600px)": { padding: "6px 0px" },
            }}
            employeeNum={userAttendanceData?.absent || 0}
            type={"Employees Absent"}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AttDashboardGraph;
