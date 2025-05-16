import React, { useCallback, useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import { useGetDashboardBookingQuery } from "../../store/services/bookingDashboard";
import { HrmsStatusObj, statusColor } from "../../utils/menuItems";

/********circular Progress size***********/

let radius = 50;
const diameter = radius * 2;

let strokeWidth = 7;

const booking = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

const defaultData = [
  { status: "approved", percentage: 0 },
  { status: "pending", percentage: 0 },
  { status: "rejected", percentage: 0 },
];

const BookingsGraph = () => {
  const [selectedValue, setSelectedValue] = useState("weekly");
  const [approvedPercentage, setApprovedPercentage] = useState(0);
  const [pendingPercentage, setPendingPercentage] = useState(0);
  const [rejectedPercentage, setRejectedPercentage] = useState(0);
  const { data } = useGetDashboardBookingQuery();

  // const { bookings } = useSelector((state) => state.bookings);

  // const bookingCalculate = useCallback(
  //   (type) => {
  //     const date = dayjs(Date.now());
  //     const totalBookings = bookings?.filter((meet) => {
  //       if (
  //         type === "weekly" &&
  //         date.diff(dayjs(meet.createdAt), "week") === 0
  //       ) {
  //         return meet;
  //       }
  //       if (
  //         type === "monthly" &&
  //         date.diff(dayjs(meet.createdAt), "month") === 0
  //       ) {
  //         return meet;
  //       }
  //       if (
  //         type === "yearly" &&
  //         date.diff(dayjs(meet.createdAt), "year") === 0
  //       ) {
  //         return meet;
  //       }
  //       return false;
  //     });

  //     const approved = totalBookings?.filter(
  //       (booking) => booking?.status === "approved"
  //     )?.length;
  //     const approvedPerc = ((approved / totalBookings?.length) * 100)?.toFixed(
  //       2
  //     );

  //     const pending = totalBookings?.filter(
  //       (booking) => booking?.status === "pending"
  //     )?.length;
  //     const pendingPerc = ((pending / totalBookings?.length) * 100)?.toFixed(2);
  //     const rejected = totalBookings?.filter(
  //       (booking) => booking?.status === "rejected"
  //     )?.length;
  //     const rejectedPerc = ((rejected / totalBookings?.length) * 100)?.toFixed(
  //       2
  //     );

  //     setApprovedPercentage(isNaN(approvedPerc) ? 0 : parseFloat(approvedPerc));
  //     setPendingPercentage(isNaN(pendingPerc) ? 0 : parseFloat(pendingPerc));
  //     setRejectedPercentage(isNaN(rejectedPerc) ? 0 : parseFloat(rejectedPerc));
  //   },
  //   [bookings]
  // );

  // useEffect(() => {
  //   bookingCalculate(selectedValue);
  // }, [bookingCalculate, selectedValue]);

  useEffect(() => {
    if (data) {
      let arr = data[selectedValue]?.data;
    }
  }, [data, selectedValue]);

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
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
            Bookings
          </Typography>
          <BasicSelect
            name={"selectedValue"}
            label={"Booking"}
            value={selectedValue}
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
            flexWrap: "wrap"
          }}
        >
          {data && data[selectedValue]?.data?.length > 0
            ? data[selectedValue]?.data?.map((item) => {
              if(!HrmsStatusObj[item?.status]) return <></>
              return (
                <Box key={item.status}>
                  <Box position="relative" display="inline-flex">
                    <CircularProgress
                      variant="determinate"
                      value={parseFloat(item.percentage) || 0}
                      thickness={strokeWidth}
                      size={diameter}
                      style={{ color: statusColor[item.status] }}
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
                    {HrmsStatusObj[item.status]}
                  </Typography>
                </Box>
              )})
            : defaultData?.map((item) => (
                <Box key={item.status}>
                  <Box position="relative" display="inline-flex">
                    <CircularProgress
                      variant="determinate"
                      value={parseFloat(item.percentage) || 0}
                      thickness={strokeWidth}
                      size={diameter}
                      style={{ color: statusColor[item.status] }}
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
                    {HrmsStatusObj[item.status]}
                  </Typography>
                </Box>
              ))}
          {/* <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={rejectedPercentage}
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
              Rejected
            </Typography>
          </Box>
          <Box>
            <Box position="relative" display="inline-flex">
              <CircularProgress
                variant="determinate"
                value={pendingPercentage}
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
              Pending
            </Typography>
          </Box> */}
        </Box>
      </Box>
    </>
  );
};

export default BookingsGraph;
