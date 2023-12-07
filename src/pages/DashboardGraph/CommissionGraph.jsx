import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import {
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";

const commission = [
  { value: "lastWeekDailyCommission", label: "Weekly" },
  { value: "monthlyCommission", label: "Monthly" },
  { value: "yearlyCommission", label: "Yearly" },
];

const CommissionGraph = () => {
  const [selectedValue, setSelectedValue] = useState("lastWeekDailyCommission");
  const [data, setData] = useState({});

  const getData = useCallback(async () => {
    try {
      const { data } = await API_AXIOS.get(Apis.getCommissionData);
      setData(data);
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    getData();
  }, [getData]);

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const totalPrice = useMemo(() => {
    return data[selectedValue]?.reduce((total, currentValue) => {
      return total + currentValue?.totalCommission;
    }, 0);
  }, [data, selectedValue]);

  return (
    <>
      <Box
        sx={{
          bgcolor: "#FCFAFA",
          boxShadow: 3,
          p: { xs: "1rem 1rem", sm: "2rem 2rem" },
          borderRadius: "11.7px",
          height: { xs: "24rem", md: "100%" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "20px", sm: "28px" },
              fontWeight: 700,
              lineHeight: "38px",
              color: "#202020",
            }}
          >
            Commission
          </Typography>
          <BasicSelect
            name="Monthly"
            label={"Commission"}
            handleChange={handleSelectChange}
            size="small"
            value={selectedValue}
            items={commission}
          />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          {/* <Box sx={{ display: "flex", gap: 1 }}>
            <Typography
              sx={{ fontSize: { xs: "12px", sm: "16px" }, color: "#000000" }}
            >
              Last Week{" "}
            </Typography>
            <Typography
              sx={{ fontSize: { xs: "12px", sm: "16px" }, color: "#37D159" }}
            >
              $563,443
            </Typography>
          </Box> */}
          <Box sx={{ display: "flex", gap: 1, ml: "auto" }}>
            <Typography
              sx={{ fontSize: { xs: "12px", sm: "16px" }, color: "#000000" }}
            >
              {totalPrice ? totalPrice : null}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ height: "80%" }}>
          {data[selectedValue]?.length > 0 ? (
            <ResponsiveContainer width="100%" height={"100%"}>
              <BarChart
                margin={{ top: 30 }}
                data={data[selectedValue] || []}
                dot={false}
              >
                <CartesianGrid />
                <XAxis
                  dataKey={
                    selectedValue === "lastWeekDailyCommission"
                      ? "dayOfWeek"
                      : selectedValue === "monthlyCommission"
                      ? "month"
                      : "year"
                  }
                />
                <YAxis axisLine={false} />
                <Tooltip />
                <Bar
                  dataKey={"totalCommission"}
                  fill="#363062"
                  radius={[20, 20, 0, 0]}
                  maxBarSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <Box
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "2rem",
              }}
            >
              No Data Found
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
};

export default CommissionGraph;
