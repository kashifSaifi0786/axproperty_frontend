import React from "react";
import CustomGraph from "./CustomGraph";
import { Box } from "@mui/material";

const AttendanceGraph = () => {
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
          labels={["TOTAL", "PRESENT", "ON LEAVE", "HALF DAY", "ABSENT"]}
          colors={["#CDE7FF", "#4ABC04", "#0095FF", "#FFE500", "#FF0000"]}
          series={[100, 30, 20, 40, 10]}
        />
      </Box>
    </>
  );
};

export default AttendanceGraph;
