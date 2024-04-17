import React, { useEffect, useState } from "react";
import CustomGraph from "./CustomGraph";
import { Box } from "@mui/material";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";

const AttendanceGraph = () => {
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
    <>
      <Box
        sx={{
          boxShadow: "3px 4px 10px 0px #00000012",
          border: "0.5px solid #d8d6d2",
          borderRadius: "10px",
          backgroundColor: "#FFFFFF",
          padding: "10px 10px",
        }}
      >
        <CustomGraph
          graphTitle={"Attendance"}
          pieHeight={"100%"}
          legendPosition={"right"}
          labels={["TOTAL", "PRESENT", "ABSENT", "ON LEAVE", "HALFDAY"]}
          colors={["#CDE7FF", "#4ABC04", "#FF0000", "#0095FF", "#FFE500"]}
          series={[
            userAttendanceData?.total || 0,
            userAttendanceData?.present || 0,
            userAttendanceData?.absent || 0,
            userAttendanceData?.leave | 0,
            userAttendanceData?.halfDay || 0,
          ]}
        />
      </Box>
    </>
  );
};

export default AttendanceGraph;
