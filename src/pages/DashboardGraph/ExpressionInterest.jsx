import React, { useEffect, useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Grid, Typography, Paper, Box, IconButton, Menu } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import Apis from "../../utils/apis";
import { API_AXIOS } from "../../http/interceptor";
import { toast } from "react-toastify";
import {
  bookingEntryStatusObj,
  confirmedBusiness,
} from "../../utils/menuItems";
import { MoreVert } from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

const ExperessionInterest = () => {
  const [apiDatas, setApiDatas] = useState(null);

  const monthName = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const [anchorEll, setAnchorEll] = useState(null);
  const currentDate = new Date();
  const defaultMonth = currentDate.getMonth() + 1;
  const defaultYear = currentDate.getFullYear();
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [selectedYear, setSelectedYear] = useState(defaultYear);
  const [selectedValue, setSelectedValue] = useState("total");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const firstDayOfMonth = dayjs().startOf("month");
    const lastDayOfMonth = dayjs().endOf("month");

    setStartDate(firstDayOfMonth);
    setEndDate(lastDayOfMonth);
    setIsInitialized(true);
  }, []);

  const MonthEnums = {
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
    setAnchorEll(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEll(null);
  };
  //   const monthIndex = Object.values(MonthEnums).indexOf(month) + 1;
  //   setSelectedMonth(monthIndex);
  //   handleMenuClose();
  // };

  // const handleYearChange = (year) => {
  //   setSelectedYear(year);
  //   handleMenuClose();
  // };

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const handleSubmit = async () => {
    let sendData = {
      startDate: startDate,
      endDate: endDate,
      value: selectedValue,
    };
    // setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.expressionInterest}`,
        sendData
      );
      setApiDatas(data);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
  };

  useEffect(() => {
    if (isInitialized) {
      handleSubmit();
    }
  }, [selectedValue, startDate, endDate, isInitialized]);

  const totalValue = useMemo(() => {
    return apiDatas?.data?.reduce((acc, cur) => acc + cur.totalValue, 0);
  }, [apiDatas?.data]);

  const [state, setState] = React.useState({
    series: [
      {
        data: [400, 430, 448, 470, 540],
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
          barHeight: 35,
        },
        dataLabels: {
          position: "top",
        },
      },
      colors: ["#FFD700", "#FFD700", "#FFD700", "#FFD700", "#FFD700"],
      dataLabels: {
        enabled: true,
        style: {
          colors: ["#000"],
        },
        position: "top",
        formatter: function (val, opt) {
          const categoryLabel =
            opt.w.config.xaxis.categories[opt.dataPointIndex];

          return `${categoryLabel}: ${val.toFixed(2)}`;
        },
        offsetX: 1,
      },
      xaxis: {
        categories: [],
      },
      yaxis: {
        labels: {
          show: false,
        },
      },
    },
  });

  useEffect(() => {
    if (apiDatas?.data) {
      const data = apiDatas.data.map((item) => item.totalValue.toFixed(2));
      const categories = apiDatas.data.map(
        (item) => bookingEntryStatusObj[item.status]
      );
      const count = apiDatas.data.map((item) => item.count);

      setState((prevState) => ({
        ...prevState,
        series: [
          {
            data: data,
          },
        ],
        options: {
          ...prevState.options,
          xaxis: {
            categories: categories,
          },
          count: {
            count: count,
          },
        },
      }));
    }
  }, [apiDatas]);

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
              minHeight: "600px",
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
              Expression of Interest
            </Typography>
            <Box display="flex">
              <Box sx={{ width: "50%" }}>
                <BasicSelect
                  name={"selectedValue"}
                  label={"Expression Of Interest"}
                  size="small"
                  handleChange={handleSelectChange}
                  value={selectedValue}
                  items={confirmedBusiness}
                />
              </Box>

              <Box sx={{ width: "50%" }}>
                <Typography
                  variant="subtitle1"
                  align="right"
                  gutterBottom
                  sx={{
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  <span style={{ color: "green" }}>TOTAL</span> {totalValue} AED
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
                  {monthName[selectedMonth - 1]}, {selectedYear}
                </Typography>
              </Box>
            </Box>
            {apiDatas?.data.length > 0 ? (
              <ReactApexChart
                options={state.options}
                series={state.series}
                type="bar"
                height={350}
              />
            ) : (
              <h1
                style={{
                  fontSize: "25px",
                  textAlign: "center",
                  marginTop: "70px",
                  marginBottom: "250px",
                }}
              >
                No Data Available
              </h1>
            )}
            <Box
              sx={{
                minHeight: "100px",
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
              {apiDatas?.data?.length > 0 ? (
                <div>
                  {/* Header Row */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "3px",
                      fontWeight: "bold",
                      borderBottom: "1px solid #ccc",
                      paddingBottom: "5px",
                      marginBottom: "10px",
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      align="left"
                      sx={{ fontSize: "12px", fontWeight: "bold" }}
                    >
                      Status
                    </Typography>
                    <Box display={"flex"} textAlign={"right"} gap={3}>
                      <Typography
                        variant="subtitle1"
                        align="right"
                        sx={{ fontSize: "12px", fontWeight: "bold" }}
                      >
                        Total Bookings
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        align="right"
                        sx={{ fontSize: "12px", fontWeight: "bold" }}
                      >
                        Total Value
                      </Typography>
                    </Box>
                  </Box>

                  {/* Data Rows */}
                  {apiDatas.data.map((item) => (
                    <div key={item.status}>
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
                            fontWeight: 400,
                            fontSize: "12px",
                            lineHeight: "11.72px",
                            minHeight: "80px",
                          }}
                        >
                          {bookingEntryStatusObj[item.status]}
                        </Typography>
                        <Box display={"flex"} textAlign={"right"} gap={8}>
                          <Typography
                            variant="subtitle1"
                            // align="right"
                            sx={{
                              fontWeight: 400,
                              fontSize: "12px",
                              // lineHeight: "11.72px",
                            }}
                          >
                            {item.count}
                          </Typography>
                          <Typography
                            variant="subtitle1"
                            // align="right"
                            sx={{
                              fontWeight: 400,
                              fontSize: "12px",
                            }}
                          >
                            {item.totalValue.toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    </div>
                  ))}
                </div>
              ) : (
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{ fontWeight: 400, fontSize: "12px" }}
                >
                  No data available
                </Typography>
              )}
            </Box>

            {/* <Menu
              anchorEll={anchorEll}
              open={Boolean(anchorEll)}
              onClose={handleMenuClose}
              style={{
                position: "absolute",
                top: "30px",
                left: "70%",
              }}
              // ml="100px"
              marginTop={"30%"}
            > */}
            <Menu
              anchorEll={anchorEll}
              open={Boolean(anchorEll)}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: "center",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "center",
                horizontal: "right",
              }}
            >
              {/* <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  width: "400px",
                }}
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
                  {Object.keys(MonthEnums).map((key) => (
                    <MenuItem
                      key={key}
                      onClick={() => handleMonthChange(MonthEnums[key])}
                    >
                      {MonthEnums[key]}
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
              </Box> */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "300px",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 1,
                }}
                margin="4px"
              >
                <Grid item>
                  <Typography
                    sx={{
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                      color: "#000000",
                    }}
                  >
                    Start Date
                  </Typography>
                  <DatePicker
                    value={startDate}
                    onChange={(newValue) => setStartDate(newValue)}
                    sx={{ width: "100%" }}
                    placeholder="start"
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                </Grid>

                <Grid item>
                  <Typography
                    sx={{
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                      color: "#000000",
                    }}
                  >
                    End Date
                  </Typography>
                  <DatePicker
                    value={endDate}
                    onChange={(newValue) => setEndDate(newValue)}
                    sx={{ width: "100%" }}
                    placeholder="start"
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                </Grid>
              </Box>
            </Menu>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ExperessionInterest;
