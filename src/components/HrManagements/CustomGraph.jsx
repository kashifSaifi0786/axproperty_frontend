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




import React from 'react';
import ReactApexChart from 'react-apexcharts';

const CustomGraph = () => {
  const options = {
    chart: {
      type: 'donut'
    },
    labels: ['PRESENT', 'ON LEAVE', 'HALF DAY', 'ABSENT'],
    series: [44, 55, 13, 43],
    dataLabels: {
      enabled: false
    },
    // colors: ['#CDE7F', '#4ABC04', '#0095FF', '#FF0000'],
    colors: ['#FF5733', '#33FF57', '#5733FF', 'black'],
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 200
        },
        legend: {
          position: 'left'
        }
      }
    }]
  };

  return (
  <>
    <ReactApexChart options={options} series={options.series} type="donut" height={200} />
  </>
  );
};


export default CustomGraph;



