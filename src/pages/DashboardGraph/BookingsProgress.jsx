import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import { useSelector } from "react-redux";


const booking = [
  { value: "Monthly", label: "Monthly" },
  { value: "weekly", label: "Weekly" },
  { value: "Yearly", label: "Yearly" },
];

const BookingsGraph = () => {
  const [values, setValues] = useState("");
  const [approvedPercentage, setApprovedPercentage] = useState(0);
  const [pendingPercentage, setPendingPercentage] = useState(0);
  const [rejectedPercentage, setRejectedPercentage] = useState(0);
  // const [monthly, setMonthly] = useState(0);
  // const [weekly, setWeekly] = useState(0);
  // const [yearly, setYearly] = useState(0);
  const { bookings } = useSelector((state) => state.bookings);

  

  




  useEffect(() => {
    const approved = bookings?.filter(
      (booking) => booking?.status === "approved"
    )?.length;
    const pending = bookings?.filter(
      (booking) => booking?.status === "pending"
    )?.length;
    const rejected = bookings?.filter(
      (booking) => booking?.status === "rejected"
    )?.length;

    setApprovedPercentage(((approved / bookings?.length) * 100).toFixed(2));
    setPendingPercentage(((pending / bookings?.length) * 100).toFixed(2));
    setRejectedPercentage(((rejected / bookings?.length) * 100).toFixed(2));
  }, [bookings]);

  const handleChange = (event) => {
    setValues(event.target.value);
  };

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
            Bookings
          </Typography>
          <BasicSelect
            name={"monthly"}
            label={"Monthly"}
            value={values}
            handleChange={handleChange}
            size="small"
            items={booking}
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
                value={approvedPercentage}
                thickness={strokeWidth}
                size={diameter}
                style={{ color: "#1DC323" }}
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
                >{`${approvedPercentage || 0}%`}</div>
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
              Aproved
            </Typography>
          </Box>
          <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={pendingPercentage}
                thickness={strokeWidth}
                size={diameter}
                style={{ color: "#CF0000" }}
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
                    fontSize: { xs: "15px", sm: "22.4px" },
                  }}
                >{`${pendingPercentage || 0}%`}</div>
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
              Rejected
            </Typography>
          </Box>
          <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={rejectedPercentage}
                thickness={strokeWidth}
                size={diameter}
                style={{ color: "#FEDB32" }}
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
                >{`${rejectedPercentage || 0}%`}</div>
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
              Pending
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default BookingsGraph;
