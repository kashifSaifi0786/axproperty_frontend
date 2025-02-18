import React from "react";
import ReactApexChart from "react-apexcharts";
import { Container, Grid, Typography, Paper, Box } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
const categories = [
  "South Korea",
  "Canada",
  "United Kingdom",
  "Netherlands",
  "Italy",
];

const ExperessionInterest = () => {
  const [state, setState] = React.useState({
    series: [
      {
        data: [400, 430, 448, 470, 540], // Only 5 bars data
      },
    ],
    options: {
      chart: {
        type: "bar",
        height: 350,
        toolbar: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          borderRadius: 4,
          borderRadiusApplication: "end",
          horizontal: true,
          columnWidth: "40%",
          barSpacing: 10,
        },
        dataLabels: {
          position: "bottom",
        },
      },
      colors: ["#FFD700", "#FFD700", "#FFD700", "#FFD700", "#FFD700"],
      dataLabels: {
        enabled: true,
        style: {
          colors: ["#000"],
        },
        position: "start",
        formatter: function (val, opt) {
          return categories[opt.dataPointIndex] + ": " + val; // Display category inside bars
        },
        offsetX: 1,
      },
      xaxis: {
        categories: [
          "South Korea",
          "Canada",
          "United Kingdom",
          "Netherlands",
          "Italy",
        ],
      },
      yaxis: {
        labels: {
          show: false,
        },
      },
    },
  });

  return (
    <Box style={{ padding: 0, width: "100%" }}>
      <Grid
        container
        spacing={3}
        direction="column"
        alignItems="flex-start"
        justifyContent="flex-start"
      >
        <Grid item xs={12} style={{ width: "100%" }}>
          <Paper
            elevation={3}
            style={{ padding: "20px", width: "100%", borderRadius: "10px" }}
          >
            <Typography
              variant="subtitle1"
              align="left"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: "22px",
                lineHeight: "25.78px",
              }}
              mb={4}
            >
              Expression of Interest
            </Typography>
            <Box display="flex">
              <Box sx={{ width: "50%" }}>
                <BasicSelect
                  name={"selectedValue"}
                  label={"Confirmed Business"}
                  size="small"
                />
              </Box>

              <Box sx={{ width: "50%" }}>
                <Typography
                  variant="subtitle1"
                  align="right"
                  gutterBottom
                  sx={{
                    fontWeight: 700,
                    fontSize: "11.25px",
                  }}
                >
                  <span style={{ color: "green" }}>TOTAL</span> 557, 235.31 AED
                </Typography>
                <Typography
                  variant="subtitle1"
                  align="right"
                  gutterBottom
                  sx={{
                    fontWeight: 400,
                    fontSize: "10px",
                    lineHeight: "11.72px",
                  }}
                >
                  February, 2025
                </Typography>
              </Box>
            </Box>
            <ReactApexChart
              options={state.options}
              series={state.series}
              type="bar"
              height={350}
            />
            <Box
              sx={{
                height: "auto",
                gap: "10px",
                borderRadius: "5px",
                borderWidth: "0.5px",
                padding: "10px",
                borderColor: "#ccc",
                borderStyle: "solid",
                background: "#FCFAFA",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "3px",
                }}
              >
                <Typography
                  variant="subtitle1"
                  align="left"
                  sx={{
                    // fontFamily: "Roboto",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "11.72px",
                    minHeight: "80px",
                  }}
                >
                  EOI Picked
                </Typography>
                <Typography
                  variant="subtitle1"
                  align="right"
                  sx={{
                    // fontFamily: "Roboto",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "11.72px",
                  }}
                >
                  Value 1
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ExperessionInterest;
