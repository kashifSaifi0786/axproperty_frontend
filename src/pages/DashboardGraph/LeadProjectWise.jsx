import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Grid, Typography, Paper, Box, IconButton, Menu } from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import Apis from "../../utils/apis";
import { API_AXIOS } from "../../http/interceptor";
import { toast } from "react-toastify";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

const LeadProjectWise = () => {
  const [apiData, setApiData] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const currentDate = new Date();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [totalCount, setTotalCount] = useState(0)

  const [isInitialized, setIsInitialized] = useState(false);
  useEffect(() => {
    // const firstDayOfMonth = dayjs().startOf("month");
    // const lastDayOfMonth = dayjs().endOf("month");
    const defaultYesterdayStart = dayjs().subtract(1, 'day').startOf('day');
    const defaultYesterdayEnd = dayjs().subtract(1, 'day').endOf('day');

    setStartDate(defaultYesterdayStart);
    setEndDate(defaultYesterdayEnd);
    setIsInitialized(true);
  }, []);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSubmit = async () => {
    let sendData = {
      startDate: startDate ?? "",
      endDate: endDate ?? "",
    };
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.leadProjectWiseDashboard}?startDate=${sendData.startDate}&endDate=${sendData?.endDate}`
      );
      if (data?.leadCount) {
        const modified = data?.leadCount?.map((item) => ({
          x: item.projectName,
          y: item.count,
        }));
        setApiData(modified ?? []);
        const total = modified.reduce((prev, next) => next?.y + prev, 0)
        setTotalCount(total)
      }
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
  };

  useEffect(() => {
    if (isInitialized) {
      handleSubmit();
    }
  }, [startDate, endDate, isInitialized]);

  const [state, setState] = useState({
    series: [
      {
        name: "Leads",
        data: [],
      },
    ],
    options: {
      chart: {
        type: "line",
        height: 300,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      stroke: {
        curve: "smooth",
        width: 2,
        colors: ["#FBC02D"],
      },
      markers: {
        size: 5,
        colors: ["#616161"],
        strokeColors: "#fff",
        strokeWidth: 2,
        hover: {
          size: 7,
        },
      },
      // dataLabels: {
      //   enabled: false,
      // },
      dataLabels: {
        enabled: true,
        offsetY: -10,
        style: {
          fontSize: "12px",
          colors: ["#110"],
        },
        background: {
          enabled: true,
          borderRadius: 2,
          dropShadow: {
            enabled: false,
          },
        },
      },
      xaxis: {
        categories: undefined,
        labels: {
          style: {
            fontSize: "12px",
            colors: "#000",
          },
          formatter: function (value) {
            const val = String(value || "");
            return val.length > 10 ? val.slice(0, 10) + "..." : val;
          },
          offsetX: 6,
        },
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
      },
      yaxis: {
        labels: {
          formatter: (val) => val.toFixed(0),
          style: {
            fontSize: "12px",
            colors: "#888",
          },
        },
      },
      grid: {
        strokeDashArray: 2,
        borderColor: "#e0e0e0",
      },
      tooltip: {
        x: {
          formatter: function (_, { dataPointIndex, w }) {
            return w.config.series[0]?.data[dataPointIndex]?.x || '';
          },
        },
        y: {
          formatter: (val) => val.toFixed(0),
        },
      },
    },
  });

  useEffect(() => {
    if (apiData?.length) {
      setState((prevState) => ({
        ...prevState,
        series: [
          {
            name: "Leads",
            data: apiData,
          },
        ],
        options: {
          ...prevState.options,
          xaxis: {
            ...prevState.options.xaxis,
            categories: undefined,
          },
        },
      }));
    }
  }, [apiData]);





  return (
    <Box style={{ padding: 0, width: "100%" }} maxHeight={"475px"} minHeight={"475px"} >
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
              maxHeight: "475px",
              minHeight: "475px",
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
              Lead Project Wise
              <Typography color={"#899499"} fontSize={"15px"}>Total: {totalCount}</Typography>
            </Typography>

            {apiData?.length > 0 ? (
              <ReactApexChart
                options={state.options}
                series={state.series}
                type="line"
                height={350}
              />
            ) : (
              <h1
                style={{
                  fontSize: "18px",
                  textAlign: "center",
                  position: "relative",
                  top: "150px",
                  marginBottom: "250px",
                }}
              >
                No Data Available
              </h1>
            )}

            {/* </Box> */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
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

export default LeadProjectWise;
