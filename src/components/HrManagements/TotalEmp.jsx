import React, { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import { CustomBox } from "./CustomBox";
import CustomGraph from "./CustomGraph";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { Card } from "./Card";

const TotalEmp = () => {
  const [userDashboardData, setUserDashboardData] = useState([]);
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
    <Box sx={{ marginTop: "2rem" }}>
      <Grid container rowSpacing={2} columnSpacing={2}>
        <Grid item xs={12} sm={6} md={6}>
          <CustomBox style={{ border: "0.5px solid #EFF4FA" }}>
            <CustomGraph
              graphTitle={"Total Employees"}
              legendPosition={"right"}
              pieHeight={"100%"}
              labels={["ALL", "APPROVED", "REJECTED", "PENDING", "NEW"]}
              // labels={Object?.keys(userDashboardData || {})}
              colors={["#CDE7FF", "#4ABC04", "#FF0000", "#0095FF", "#FFE500"]}
              // series={Object?.values(userDashboardData || {})}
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
            style={{
              padding: "68px 32px",
              "@media(max-width: 600px)": { padding: "12px 2px" },
            }}
            employeeNum={userDashboardData?.total || 0}
            type={"Total Employees"}
          />
        </Grid>
        <Grid item xs={6} sm={3.5} md={2}>
          <Card
            style={{
              padding: "68px 32px",
              "@media(max-width: 600px)": { padding: "12px 2px" },
            }}
            employeeNum={userDashboardData?.leave || 0}
            type={"Employees on Leave"}
          />
        </Grid>
        <Grid item xs={6} sm={3.5} md={2}>
          <Card
            style={{
              padding: "68px 32px",
              "@media(max-width: 600px)": { padding: "12px 2px" },
            }}
            employeeNum={userDashboardData?.absent || 0}
            type={"Employees Absent"}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default TotalEmp;
