import React, { useState, useEffect } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import { useSelector } from "react-redux";

const meeting = [
  { value: "Monthly", label: "Monthly" },
  { value: "Weekly", label: "Weekly" },
  { value: "Yearly", label: "Yearly" },
];

const MeetingsProgress = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const [scheduledPercentage, setScheduledPercentage] = useState(0);
  const [conductedPercentage, setConductedPercentage] = useState(0);
  const [reScheduledPercentage, setReScheduledPercentage] = useState(0);
  // const [monthly, setMonthly] = useState(0);
  // const [weekly, setWeekly] = useState(0);
  // const [yearly, setYearly] = useState(0);
  const { meetings } = useSelector((state) => state.meetings);

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  
   

  useEffect(() => {
    const scheduled = meetings.filter(item => item?.meetings?.length > 0 && item?.meetings[item?.meetings?.length - 1]?.status === 'schedule');
    const conducted = meetings.filter(item => item?.meetings?.length > 0 && item?.meetings[item?.meetings?.length - 1]?.status === 'conducted');
    const reschedule = meetings.filter(item => item?.meetings?.length > 0 && item?.meetings[item?.meetings?.length - 1]?.status === 'reschedule');
    

    setScheduledPercentage(((scheduled?.length / meetings?.length) * 100).toFixed(2));
    setConductedPercentage(((conducted?.length / meetings?.length) * 100).toFixed(2));
    setReScheduledPercentage(((reschedule?.length / meetings?.length) * 100).toFixed(2));
  }, [meetings]);

  
  /********circular Progress size***********/
  let radius = 50;
  const diameter = radius * 2;
  let strokeWidth = 7;

   
  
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
            name="Monthly"
            label={"Monthly"}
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
          <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={scheduledPercentage}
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
                >{`${scheduledPercentage || 0}%`}</div>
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
              Scheduled
            </Typography>
          </Box>
          <Box>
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
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default MeetingsProgress;
