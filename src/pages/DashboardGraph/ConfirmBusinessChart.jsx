import React, { useEffect, useMemo, useState } from "react";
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
import Apis from "../../utils/apis";
import { API_AXIOS } from "../../http/interceptor";
import { toast } from "react-toastify";
import { bookingEntryStatusObj } from "../../utils/menuItems";
// import { confirmedBusiness } from "../../utils/menuItems";
const categories = [
  "South Korea",
  "Canada",
  "United Kingdom",
  "Netherlands",
  "Italy",
];

const ApexChartWithMaterialUI = () => {
  const [apiData, setApiData] = useState(null);

  const monthNames = [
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
  const confirmedBusiness = [
    { label: "Sum of Value of Property", value: "total" },
    { label: "Sum of Gross Revenue", value: "commission" },
    { label: "Sum of Client Loyalty", value: "clientLoyalty" },
    { label: "Sum of Broker", value: "brokerReferral" },
    { label: "Sum of Net Revenue", value: "netCommission" },
  ];
  const [anchorEl, setAnchorEl] = useState(null);
  const currentDate = new Date();
  const defaultMonth = currentDate.getMonth() + 1;
  const defaultYear = currentDate.getFullYear();
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [selectedYear, setSelectedYear] = useState(defaultYear);
  const [selectedValue, setSelectedValue] = useState("total");
  const currentYear = new Date().getFullYear();
  const [totalSum, setTotalSum] = useState(0);

  // const years = Array.from(
  //   { length: 11 },
  //   (_, index) => currentYear - 5 + index
  // );
  const years = Array.from({ length: 11 }, (_, i) => currentYear - i);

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
    const monthIndex = Object.values(MonthEnum).indexOf(month) + 1;
    setSelectedMonth(monthIndex);
    console.log(`Selected Month: ${monthIndex}`);
    handleMenuClose();
  };

  const handleYearChange = (year) => {
    setSelectedYear(year);
    console.log(`Selected Year: ${year}`);
    handleMenuClose();
  };

  const handleSelectChange = (event) => {
    console.log("sendData selectedValue:", event.target.value);
    setSelectedValue(event.target.value);
  };

  const handleSubmit = async () => {
    let sendData = {
      year: selectedYear,
      month: selectedMonth,
      value: selectedValue,
    };
    // setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.confirmedBusiness}`,
        sendData
      );
      setApiData(data);
      console.log("sendData data", data);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    // setsubmitLoading(false);

    console.log("sendData", sendData);
  };

  useEffect(() => {
    handleSubmit();
  }, [selectedMonth, selectedYear, selectedValue]);

  const totalValue = useMemo(() => {
    return apiData?.data?.reduce((acc, cur) => acc + cur.totalValue, 0);
  }, [apiData?.data]);

  const [state, setState] = useState({
    series: [],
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
      colors: "#FFD700",
      dataLabels: {
        enabled: true,
        style: {
          colors: ["#000"],
        },
        position: "top",
        formatter: function (val, opt) {
          const categoryLabel =
            opt.w.config.xaxis.categories[opt.dataPointIndex];

          return `${categoryLabel}: ${val}`;
        },
        offsetX: 10,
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
    if (apiData?.data) {
      const data = apiData.data.map((item) => item.totalValue);
      const categories = apiData.data.map(
        (item) => bookingEntryStatusObj[item.status]
      );
      const count = apiData.data.map((item) => item.count);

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
  }, [apiData]);

  return (
    <Box style={{ padding: 0, width: "100%" }} minHeight={"600px"}>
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
              Confirmed Business
            </Typography>

            <Box display="flex">
              <Box sx={{ width: "50%" }}>
                <BasicSelect
                  name={"selectedValue"}
                  label={"Confirmed Business"}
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
                    fontSize: "12px",
                    lineHeight: "11.72px",
                  }}
                >
                  {monthNames[selectedMonth - 1]}, {selectedYear}
                </Typography>
              </Box>
            </Box>

            {apiData?.data.length > 0 ? (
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
              {apiData?.data?.length > 0 ? (
                <div>
                  {/* Header Row */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      borderBottom: "1px solid #ccc",
                      paddingBottom: "5px",
                      marginBottom: "10px",
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      align="left"
                      sx={{ fontSize: "12px", flex: 1, fontWeight: "bold" }}
                    >
                      Status
                    </Typography>
                    <Box
                      display="flex"
                      flex={1}
                      justifyContent="flex-end"
                      gap={6}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontSize: "12px",
                          textAlign: "right",
                          fontWeight: "bold",
                          minWidth: "100px",
                        }}
                      >
                        Total Bookings
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontSize: "12px",
                          textAlign: "right",
                          fontWeight: "bold",
                          minWidth: "100px",
                        }}
                      >
                        Total Value
                      </Typography>
                    </Box>
                  </Box>

                  {/* Data Rows */}
                  {apiData.data.map((item) => (
                    <Box
                      key={item.status}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        padding: "5px 0",
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        align="left"
                        sx={{ fontWeight: 400, fontSize: "12px", flex: 1 }}
                      >
                        {bookingEntryStatusObj[item.status]}
                      </Typography>
                      <Box
                        display="flex"
                        flex={1}
                        justifyContent="flex-end"
                        gap={6}
                      >
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 400,
                            fontSize: "12px",
                            textAlign: "right",
                            minWidth: "100px",
                          }}
                        >
                          {item.count}
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 400,
                            fontSize: "12px",
                            textAlign: "right",
                            minWidth: "100px",
                          }}
                        >
                          {item.totalValue}
                        </Typography>
                      </Box>
                    </Box>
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

            {/* </Box> */}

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
