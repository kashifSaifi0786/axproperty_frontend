import React, { useMemo, useState } from "react";
import Chart from "react-apexcharts";
import { Box, Typography, MenuItem, Select } from "@mui/material";
import { useLeadQualityQuery } from "../../store/services/leads";

const statusColor = {
  Total: "#37D159",
  Qualified: "#344BFD",
  Disqualified: "#F4A79D",
  Pending: "#F68D2B",
  Lost: "#CF0000",
};

const durationOptions = [
  { value: "yesterday", label: "Yesterday" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

function LeadQualityGraph() {
  const [selectedValue, setSelectedValue] = useState("yesterday");
  const { data, isLoading } = useLeadQualityQuery({});

  
  let chartData = data?.[selectedValue] || {
        "Qualified": 0,
        "Disqualified": 0,
        "Pending": 0,
        "Lost": 0,
        "Total": 0
    };


  chartData = {
    Total: chartData.Total,
    Qualified: chartData.Qualified,
    Disqualified: chartData.Disqualified,
    Pending: chartData.Pending,
    Lost: chartData.Lost
  }
  const chartDataWithoutTotal = {...chartData}
  delete chartDataWithoutTotal.Total
  // Extract labels and series
  const labels = Object.keys(chartDataWithoutTotal ?? {});
  let series = Object.values(chartDataWithoutTotal ?? {});
  const colors = labels.map((item) => statusColor[item] || "#ccc");

  const isEmptyData = !series || series.reduce((a, b) => a + b, 0) === 0;

const options = useMemo(() => {
  return {
    chart: {
      type: "donut",
    },
    labels: isEmptyData ? ["No Data"] : labels,
    colors: isEmptyData ? ["#e0e0e0"] : colors,
    stroke: {
      width: 0,
    },
    dataLabels: {
      enabled: !isEmptyData,
      formatter: function (val) {
        return `${Math.round(val)}%`;
      },
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    legend: {
      show: false,
    },
    tooltip: {
      enabled: !isEmptyData,
      y: {
        formatter: (val) => `${val} leads`,
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "50%",
          labels: {
            show: true,
            total: {
              show: true,
              label: isEmptyData ? "No Data" : "Total",
              formatter: () => isEmptyData ? "0" : chartData.Total.toString(),
            },
          },
        },
      },
    },
  };
}, [isEmptyData, labels, colors, selectedValue, chartData.Total]);




// For the series:
series = isEmptyData ? [100] : series;

  return (
    <Box
      sx={{
        bgcolor: "#FCFAFA",
        boxShadow: 3,
        p: { xs: "0.5rem 0.5rem", sm: "1.2rem" },
        borderRadius: "11.7px",
      }}
      maxHeight={"475px"} 
      minHeight={"475px"}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography
          sx={{ fontSize: "24px", fontWeight: 700, color: "#202020" }}
        >
          Lead Quality
        </Typography>
        <Select
          size="small"
          value={selectedValue}
          onChange={(e) => setSelectedValue(e.target.value)}
        >
          {durationOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <Box mt={4} display="flex" justifyContent="center">
        {isLoading ? (
          <Typography>Loading...</Typography>
        ) : (<>
          <Chart key={selectedValue} options={options} series={series} type="donut" width="300" />
          </>
        )}
      </Box>

      <Box mt={2}>
        {Object.entries(chartDataWithoutTotal).map(([key, val], idx) => (
          <Box
            key={key}
            display="flex"
            justifyContent="space-between"
            px={2}
            py={0.5}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 5,
                  height: 5,
                  bgcolor: statusColor[key] || "#ccc",
                  borderRadius: "50%",
                }}
              />
              <Typography fontSize={"14px"}>{key}</Typography>
            </Box>
            <Typography fontWeight={600} fontSize={"14px"}>{val}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default LeadQualityGraph;