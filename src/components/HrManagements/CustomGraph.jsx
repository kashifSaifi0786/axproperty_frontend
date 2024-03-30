// import * as React from "react";
// import { PieChart, Label } from "@mui/x-charts/PieChart";
// import { ResponsiveChartContainer } from "@mui/x-charts/ResponsiveChartContainer";
// import { useDrawingArea } from "@mui/x-charts/hooks";
// import { styled } from "@mui/system"; // Import styled from @mui/system

// const size = {
//   width: 200,
//   height: 200,
// };

// const CustomPieChart = styled(PieChart)({
//   width: "100%",
//   height: "100%",
//   transform: "translateY(-50%)",

// });

// export default function CustomGraph({ color, data }) {
//   return (
//     <CustomPieChart
//       series={[{ data, innerRadius: 20 }]}
//       {...size}
//       colors={color}
//     >

//     </CustomPieChart>
//   );
// }

import { Box, Typography } from "@mui/material";
import React from "react";
import ReactApexChart from "react-apexcharts";

const CustomGraph = ({ colors, labels, series, graphTitle, pieHeight, pieWidth,legendPosition }) => {
  const options = {
    chart: {
      type: "donut",
    },
    labels: labels,
    series: series,
    dataLabels: {
      enabled: false,
    },
    colors: colors,
    responsive: [
      {
        options: {
          chart: {
            width: "100%",
            //height: "100%",

          },
          legend: {
            position: "left",
            
          },
        },
      },
    ],
    legend: {
      show: true,
      fontSize: "9px",
      
      labels: {
        colors: "#8F9BB3",
      },
      position: legendPosition,
      top: "0px",
     
      //horizontalAlign: 'right',
      onItemClick: {
        toggleDataSeries: false,
      },
      onItemHover: {
        highlightDataSeries: false,
      },
    },
  };

  return (
    <>
      <Typography
        sx={{
          color: "#000000",
          fontSize: "20px",
          fontWeight: "700",
          borderBottom: "1px solid #463812",
        }}
      >
        {graphTitle}
      </Typography>
      <Box sx={{ marginTop: "1rem" }}>
        <ReactApexChart
          options={options}
          series={options.series}
          width={pieWidth}
          height={pieHeight}
          type="donut"
        />
      </Box>
    </>
  );
};

export default CustomGraph;
