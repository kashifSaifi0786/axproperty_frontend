import React, { useEffect, useMemo, useState } from "react";
import Chart from "react-apexcharts";
import { Grid, Typography, Paper, Box, IconButton, Menu } from "@mui/material";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { DatePicker } from "@mui/x-date-pickers";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { MoreVert } from "@mui/icons-material";

const statusColor = {
  Total: "#37D159",
  Qualified: "#344BFD",
  Disqualified: "#F4A79D",
  Pending: "#F68D2B",
  Lost: "#CF0000",
};

function LeadQualityGraph() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [apiData, setApiData] = useState({});
  const [apiDataWithoutTotal, setApiDataWithoutTotal] = useState({
    Qualified: 0,
    Disqualified: 0,
    Pending: 0,
    Lost: 0,
  });
  const [anchorEl, setAnchorEl] = useState(null);
  const [chartKey, setChartKey] = useState(0);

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
        `${Apis.leadQualityDashboard}?startDate=${sendData.startDate}&endDate=${sendData?.endDate}`
      );
      if (data?.leadCount) {
        setApiData(data?.leadCount);
        const leadCount = { ...(data.leadCount || {}) };
        delete leadCount.Total;
        setApiDataWithoutTotal(leadCount);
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

  const defaultOptions = {
    chart: {
      type: "donut",
    },
    labels: ["No Data"],
    colors: ["#e0e0e0"],
    stroke: {
      width: 0,
    },
    dataLabels: {
      enabled: false,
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
      enabled: false,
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
              label: "No Data",
              formatter: () => "0",
            },
          },
        },
      },
    },
  };

  const [options, setOptions] = useState(defaultOptions);
  const [series, setSeries] = useState([100]);


  useEffect(() => {
    if (Object.keys(apiData).length > 0 && Object.keys(apiDataWithoutTotal).length > 0) {
      const newLabels = Object.keys(apiDataWithoutTotal ?? []);
      const newSeries = Object.values(apiDataWithoutTotal ?? []);
      const isEmptyData =
        !newSeries || newSeries.reduce((a, b) => a + b, 0) === 0;
      const colors = newLabels.map((item) => statusColor[item] || "#ccc");

      const total = apiData?.Total ?? 0;
      setSeries(isEmptyData ? [100] : newSeries);

      setOptions({
        chart: {
          type: "donut",
        },
        labels: isEmptyData ? ["No Data"] : newLabels,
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
                  formatter: () => isEmptyData ? "0" : `${total}`,
                },
              },
            },
          },
        },
      });
      setChartKey(prev => prev+1)
    }
  }, [apiData, apiDataWithoutTotal]);


  return (
    <Box
      style={{ padding: 0, width: "100%" }}
      maxHeight={"475px"}
      minHeight={"475px"}
    >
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
              Lead Quality
              {/* <Typography color={"#899499"} fontSize={"15px"}>
                Total: {totalCount}
              </Typography> */}
            </Typography>
            <>
              <Box mt={3} display={"flex"} justifyContent={"center"} alignItems={"center"} >
                {series && (
                  <Chart
                    key={`donut-${chartKey}`}
                    options={options}
                    series={series}
                    type="donut"
                    width="300"
                  />
                )}
              </Box>
              <Box mt={2}>
                {Object.entries(apiDataWithoutTotal).map(([key, val], idx) => (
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
                    <Typography fontWeight={600} fontSize={"14px"}>
                      {val}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </>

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
}

export default LeadQualityGraph;
