import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import CustomGraph from "./CustomGraph";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";

const LeaveGraph = ({ title }) => {
  const [leaveData, setLeaveData] = useState([]);

  useEffect(() => {
    const getLeave = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsLeaveDasbordData}`);
        setLeaveData(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getLeave();
  }, []);



  return (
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
        graphTitle={title}
        pieHeight={"100%"}
        legendPosition={"right"}
        labels={["Approved", "Rejected","Forwarded", "Pending", "Cancel"]}
        colors={["#4ABC04", "#FF0000","#000080", "#FFE500", '#FA7070']}
        series={[
          leaveData?.approved || 0,
          leaveData?.rejected || 0,
          leaveData?.forwarded || 0,
          leaveData?.pending | 0,
          leaveData?.cancel || 0,
        ]}
      />
    </Box>
  );
};

export default LeaveGraph;
