import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import CustomGraph from "./CustomGraph";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";

const InterviewGraph = ({ title }) => {
  //   const [leaveData, setLeaveData] = useState([]);

  //   useEffect(() => {
  //     const getLeave = async () => {
  //       try {
  //         const { data } = await API_AXIOS.get(`${Apis.hrmsLeaveDasbordData}`);
  //         setLeaveData(data?.data);
  //       } catch (error) {
  //         console.error("Error fetching data:", error);
  //       }
  //     };
  //     getLeave();
  //   }, []);
  const staticInterviewData = {
    selected: 10,
    scheduled: 5,
    rescheduled: 7,
    conducted: 3,
    rejected: 2,
  };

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
        labels={[
          "Scheduled",
          "Reschedule",
          "Selected",
          "Conducted",
          "Rejected",
        ]}
        colors={["#CDE7FF", "#0095FF", "#4ABC04", "#FFE500", "#FF0000"]}
        series={[
          staticInterviewData?.selected || 0,
          staticInterviewData?.scheduled || 0,
          staticInterviewData?.rescheduled || 0,
          staticInterviewData?.rejected | 0,
          staticInterviewData?.conducted || 0,
        ]}
      />
    </Box>
  );
};

export default InterviewGraph;
