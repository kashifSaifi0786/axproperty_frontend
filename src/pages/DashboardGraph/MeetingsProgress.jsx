import React, { useState, useEffect, useCallback } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import { useGetDashboardMeetingQuery } from "../../store/services/meetingDashboard";
import { meetingStatus } from "../../utils/menuItems";

/********circular Progress size***********/
let radius = 50;
const diameter = radius * 2;
let strokeWidth = 7;

const colors = {
  conducted: "#1DC624",
  schedule: "#3A82EF",
  reschedule: "#FF495F",
};

const meeting = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

const defaultData = [
  { status: "conducted", percentage: 0 },
  { status: "schedule", percentage: 0 },
  { status: "reschedule", percentage: 0 },
];

const MeetingsProgress = () => {
  const [selectedValue, setSelectedValue] = useState("weekly");
  const [scheduledPercentage, setScheduledPercentage] = useState(0);
  const [conductedPercentage, setConductedPercentage] = useState(0);
  const [reScheduledPercentage, setReScheduledPercentage] = useState(0);
  const { data } = useGetDashboardMeetingQuery();

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
    // meetingCalculate(event.target.value);
  };

  return (
    <>
      <Box
        sx={{
          bgcolor: "#FCFAFA",
          boxShadow: 3,
          p: { xs: "1rem 1rem", sm: "2rem 2rem" },
          borderRadius: "11.7px",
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
            Meetings
          </Typography>
          <BasicSelect
            name="selectedValue"
            label={"Meeting"}
            handleChange={handleSelectChange}
            size="small"
            value={selectedValue}
            items={meeting}
          />
        </Box>
        <Box
          sx={{
            p: { xs: "2rem 0rem", sm: "2rem 1rem" },
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {data && data[selectedValue]?.data?.length > 0
            ? data[selectedValue]?.data?.map((item) => (
                <Box key={item.status}>
                  <Box position="relative" display="inline-flex">
                    <CircularProgress
                      variant="determinate"
                      value={parseFloat(item.percentage) || 0}
                      thickness={strokeWidth}
                      size={diameter}
                      style={{ color: colors[item.status] }}
                    />
                    <Box
                      top={0}
                      left={0}
                      bottom={0}
                      right={0}
                      position="absolute"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <div
                        style={{
                          fontWeight: "600",
                          fontSize: { xs: "15px", sm: "20.18px" },
                        }}
                      >{`${item.percentage || 0}%`}</div>
                    </Box>
                  </Box>
                  <Typography
                    sx={{
                      textAlign: "center",
                      fontSize: { xs: "13px", sm: "20.18px" },
                      fontWeight: "600",
                      color: "#000000",
                      lineHeight: "23.65px",
                    }}
                  >
                    {meetingStatus[item.status]?.replace("Meeting", "")}
                  </Typography>
                </Box>
              ))
            : defaultData?.map((item) => (
                <Box key={item.status}>
                  <Box position="relative" display="inline-flex">
                    <CircularProgress
                      variant="determinate"
                      value={parseFloat(item.percentage) || 0}
                      thickness={strokeWidth}
                      size={diameter}
                      style={{ color: "#3A82EF" }}
                    />
                    <Box
                      top={0}
                      left={0}
                      bottom={0}
                      right={0}
                      position="absolute"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <div
                        style={{
                          fontWeight: "600",
                          fontSize: { xs: "15px", sm: "20.18px" },
                        }}
                      >{`${item.percentage || 0}%`}</div>
                    </Box>
                  </Box>
                  <Typography
                    sx={{
                      textAlign: "center",
                      fontSize: { xs: "13px", sm: "20.18px" },
                      fontWeight: "600",
                      color: "#000000",
                      lineHeight: "23.65px",
                    }}
                  >
                    {meetingStatus[item.status]?.replace("Meeting", "")}
                  </Typography>
                </Box>
              ))}
          {/* <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={conductedPercentage}
                thickness={strokeWidth}
                size={diameter}
                style={{ color: "#1DC624" }}
              />
              <Box
                top={0}
                left={0}
                bottom={0}
                right={0}
                position="absolute"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: { xs: "15px", sm: "20.18px" },
                  }}
                >{`${conductedPercentage || 0}%`}</div>
              </Box>
            </Box>
            <Typography
              sx={{
                textAlign: "center",
                fontSize: { xs: "13px", sm: "20.18px" },
                fontWeight: "600",
                color: "#000000",
                lineHeight: "23.65px",
              }}
            >
              Conducted
            </Typography>
          </Box>
          <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={reScheduledPercentage}
                thickness={strokeWidth}
                size={diameter}
                style={{ color: "#FF495F" }}
              />
              <Box
                top={0}
                left={0}
                bottom={0}
                right={0}
                position="absolute"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: { xs: "15px", sm: "20.18px" },
                  }}
                >{`${reScheduledPercentage || 0}%`}</div>
              </Box>
            </Box>
            <Typography
              sx={{
                textAlign: "center",
                fontSize: { xs: "13px", sm: "20.18px" },
                fontWeight: "600",
                color: "#000000",
                lineHeight: "23.65px",
              }}
            >
              Re-Scheduled
            </Typography>
          </Box> */}
        </Box>
      </Box>
    </>
  );
};

export default MeetingsProgress;
