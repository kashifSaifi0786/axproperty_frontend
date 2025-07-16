import React, { useEffect, useState } from "react";
import { useGetDashboardPnLDataQuery } from "../../../store/services/dashboardData";
import ReactApexChart from "react-apexcharts";
import { Box, Typography } from "@mui/material";
import BasicSelect from "../../../components/BasicSelect";

const durations = {
  weekly: "Weekly",
  monthly: "Monthly",
  quarterly: "Quarterly",
  "half-yearly": "Half Yearly",
  yearly: "Yearly",
};

function formatShortNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return "0";

  const absNum = Math.abs(num);
  const units = [
    { value: 1e30, symbol: "N" }, // Nonillion
    { value: 1e27, symbol: "Oc" }, // Octillion
    { value: 1e24, symbol: "Sp" }, // Septillion
    { value: 1e21, symbol: "Sx" }, // Sextillion
    { value: 1e18, symbol: "Qi" }, // Quintillion
    { value: 1e15, symbol: "Qa" }, // Quadrillion
    { value: 1e12, symbol: "T" }, // Trillion
    { value: 1e9, symbol: "B" }, // Billion
    { value: 1e6, symbol: "M" }, // Million
    { value: 1e3, symbol: "K" }, // Thousand
  ];

  for (let i = 0; i < units.length; i++) {
    if (absNum >= units[i].value) {
      return (
        (num / units[i].value).toFixed(1).replace(/\.0$/, "") + units[i].symbol
      );
    }
  }

  return num.toString();
}

const ProfitAndLoss = () => {
  const [duration, setDuration] = useState("yearly");
  const { data } = useGetDashboardPnLDataQuery({ duration });

  const [state, setState] = useState({
    series: [
      {
        name: "Net Profit",
        data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
      },
      {
        name: "Revenue",
        data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
      },
    ],
    options: {
      colors: ["#FFC857", "#E7E3DB"],
      chart: {
        type: "bar",
        height: 320,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "40%",
          borderRadius: 5,
          borderRadiusApplication: "end",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      xaxis: {
        categories: [
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
        ],
      },
      fill: {
        opacity: 1,
      },
      yaxis: {
        labels: {
          formatter: function (val) {
            return formatShortNumber(val);
          },
        },
      },
      // Optional: tooltip formatting
      tooltip: {
        y: {
          formatter: function (val) {
            return formatShortNumber(val);
          },
        },
      },
    },
  });

  useEffect(() => {
    if (!data) return;

    setState({
      series: [
        {
          name: "Profit",
          data: data.data.map((itm) => itm?.profit),
        },
        {
          name: "Loss",
          data: data.data.map((itm) => itm?.loss),
        },
      ],
      options: {
        colors: ["#FFC857", "#E7E3DB"],
        chart: {
          type: "bar",
          height: 320,
          toolbar: {
            show: false,
          },
          zoom: {
            enabled: false,
          },
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "40%",
            borderRadius: 5,
            borderRadiusApplication: "end",
          },
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          show: true,
          width: 2,
          colors: ["transparent"],
        },
        xaxis: {
          categories: data.data.map((itm) => itm?.label),
        },
        fill: {
          opacity: 1,
        },
      },
    });
  }, data);

  return (
    <Box
      sx={{
        maxWidth: "100%",
        boxShadow: "3px 4px 10px 0px #00000012",
        border: "0.5px solid #d8d6d2",
        borderRadius: "10px",
        backgroundColor: "#FFFFFF",
        padding: "30px 30px",
        margin: "40px 0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1.5rem",
        }}
      >
        <Box
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.2rem" },
          }}
        >
          Profit & Loss
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            justifyContent: "end",
            width: "60%",
            "@media(max-width: 600px)": {
              width: "100%",
              justifyContent: "space-between",
              textAlign: "center",
            },
          }}
        >
          <BasicSelect
            value={duration}
            items={Object.keys(durations).map((itm) => ({
              label: durations[itm],
              value: itm,
            }))}
            size="small"
            name="PnLDuration"
            handleChange={(e) => setDuration(e.target.value)}
          />
        </Box>
      </Box>

      <Box sx={{ display: "flex" }}>
        <Box
          sx={{
            boxShadow: "3px 4px 10px 0px #00000012",
            border: "0.5px solid #d8d6d2",
            borderRadius: "10px",
            backgroundColor: "#FFFFFF",
            padding: "10px 10px",
            width: "fit-content",
            minWidth: "150px",
            paddingLeft: "15px",
            marginRight: "10px"
          }}
        >
          <Typography sx={{}}>Revenue</Typography>
          <Typography>
            AED {formatShortNumber(data?.totalRevenue ?? 0)}
          </Typography>
        </Box>

        <Box
          sx={{
            boxShadow: "3px 4px 10px 0px #00000012",
            border: "0.5px solid #d8d6d2",
            borderRadius: "10px",
            backgroundColor: "#FFFFFF",
            padding: "10px 10px",
            width: "fit-content",
            minWidth: "150px",
            paddingLeft: "15px",
          }}
        >
          <Typography sx={{}}>Paid / Unpaid</Typography>
          <Typography>
            AED{" "}
            {`${formatShortNumber(data?.totalPaid ?? 0)} / ${formatShortNumber(
              data?.totalUnpaid
            )}`}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ maxWidth: "100%" }}>
        <ReactApexChart
          options={state.options}
          series={state.series}
          type="bar"
          height={350}
        />
      </Box>
    </Box>
  );
};

export default ProfitAndLoss;
