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
  Divider,
} from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import { MoreVert } from "@mui/icons-material";
import { confirmedBusiness } from "../../utils/menuItems";
const categories = [
  "South Korea",
  "Canada",
  "United Kingdom",
  "Netherlands",
  "Italy",
];

const ApexChartWithMaterialUI = () => {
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

  const [anchorEl, setAnchorEl] = useState(null);
  const currentDate = new Date();
  const defaultMonth = currentDate.getMonth() + 1; // getMonth() returns 0 for January, so add 1
  const defaultYear = currentDate.getFullYear();

  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: 11 },
    (_, index) => currentYear - 5 + index
  );

  const MonthEnum = {
    JANUARY: "January",
    FEBRUARY: "February",
    MARCH: "March",
    APRIL: "April",
    MAY: "May",
    JUNE: "June",
    JULY: "July",
    AUGUST: "August",
    SEPTEMBER: "September",
    OCTOBER: "October",
    NOVEMBER: "November",
    DECEMBER: "December",
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    const monthIndex = Object.values(MonthEnum).indexOf(month) + 1;
    console.log(`Selected Month: ${monthIndex}`);
    handleMenuClose();
  };

  const handleYearChange = (year) => {
    setSelectedYear(year);
    console.log(`Selected Year: ${year}`);
    handleMenuClose();
  };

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
            style={{
              padding: "20px",
              width: "100%",
              borderRadius: "10px",
              position: "relative",
            }}
          >
            <IconButton
              aria-controls="menu"
              aria-haspopup="true"
              size="small"
              onClick={handleMenuClick}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
              }}
            >
              <MoreVert />
            </IconButton>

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
              Confirmed Business
            </Typography>

            <Box display="flex">
              <Box sx={{ width: "50%" }}>
                <BasicSelect
                  name={"selectedValue"}
                  label={"Confirmed Business"}
                  size="small"
                  // value={sdsf}
                  items={confirmedBusiness}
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
                  {selectedMonth}, {selectedYear}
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
            ></Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <Box
                sx={{ display: "flex", flexDirection: "row", width: "400px" }}
              >
                <Box
                  sx={{
                    width: "50%",
                    maxHeight: "200px",
                    overflowY: "auto",
                    padding: "5px",
                    borderRight: "1px solid #ccc",
                  }}
                >
                  <Typography variant="subtitle2" sx={{ padding: "10px" }}>
                    Select Month
                  </Typography>
                  {Object.keys(MonthEnum).map((key) => (
                    <MenuItem
                      key={key}
                      onClick={() => handleMonthChange(MonthEnum[key])}
                    >
                      {MonthEnum[key]}
                    </MenuItem>
                  ))}
                </Box>

                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ margin: "10px 0" }}
                />

                <Box
                  sx={{
                    width: "50%",
                    maxHeight: "200px",
                    overflowY: "auto",
                    padding: "5px",
                  }}
                >
                  <Typography variant="subtitle2" sx={{ padding: "10px" }}>
                    Select Year
                  </Typography>
                  {years.map((year) => (
                    <MenuItem key={year} onClick={() => handleYearChange(year)}>
                      {year}
                    </MenuItem>
                  ))}
                </Box>
              </Box>
            </Menu>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ApexChartWithMaterialUI;
