import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import {
  Grid,
  Typography,
  Paper,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";

const ReportPnlChart = () => {
  const [anchorEl, setAnchorEl] = useState(null);

  // ✅ Static Data
  const staticData = [
    { x: "Project A", y: 10 },
    { x: "Project B", y: 20 },
    { x: "Project C", y: 15 },
    { x: "Project D", y: 25 },
    { x: "Project E" },
  ];
  const maxY = Math.max(...staticData.map((item) => item.y ?? 0));
  const fallbackMax = maxY || 1; // prevent divide-by-zero

  const dataSeries = staticData.map((item) => ({
    x: item.x,
    y: item.y !== undefined ? item.y : fallbackMax, // full height for undefined
  }));

  const colors = staticData.map((item) =>
    item.y === undefined ? "#BDBDBD" : "#FFB347"
  );

  const [state] = useState({
    series: [
      {
        name: "Leads",
        data: dataSeries,
      },
    ],
    options: {
      chart: {
        type: "bar",
        height: 300,
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      plotOptions: {
        bar: {
          columnWidth: "35%",
          borderRadius: 4,
          distributed: true,
        },
      },
      colors: colors,
      legend: {
        show: false,
      },
      xaxis: {
        categories: staticData.map((item) => item.x),
        labels: {
          style: { fontSize: "12px", colors: "#000" },
        },
      },
      yaxis: {
        max: fallbackMax, // Ensure full height normalization
        labels: {
          style: { fontSize: "12px", colors: "#888" },
          formatter: (val) => val.toFixed(0),
        },
      },
      tooltip: {
        y: {
          formatter: (val, { dataPointIndex }) =>
            staticData[dataPointIndex].y === undefined ? "No Data" : val,
        },
      },
      dataLabels: { enabled: false },
    },
  });

  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const handleExportClick = () => {
    const csvHeader = "Project,Leads\n";
    const csvRows = staticData.map(
      (item) => `${item.x},${item.y ?? "No Data"}`
    );
    const csvContent = csvHeader + csvRows.join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "lead_project_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box
      style={{ padding: 0, width: "100%" }}
      maxHeight={"475px"}
      minHeight={"475px"}
    >
      <Grid container spacing={3} direction="column">
        <Grid item xs={12} style={{ width: "100%" }}>
          <Paper
            elevation={3}
            style={{
              padding: "15px",
              width: "100%",
              borderRadius: "10px",
              position: "relative",
              maxHeight: "475px",
              minHeight: "475px",
            }}
          >
            <IconButton
              aria-label="export"
              size="small"
              onClick={handleExportClick}
              sx={{
                position: "absolute",
                top: "10px",
                right: "10px",
              }}
            >
              <DownloadIcon />
            </IconButton>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700, fontSize: "20px", lineHeight: "25.78px" }}
              mb={2}
            >
              Reports By Reporting Manager & PnL
            </Typography>

            <ReactApexChart
              options={state.options}
              series={state.series}
              type="bar"
              height={350}
            />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportPnlChart;
