import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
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
  const [currentData, setCurrentData] = useState([]);
  const { data } = useGetDashboardBookingQuery();

  useEffect(() => {
    if (data) {
      let arr = [...(data[selectedValue]?.data || [])]; 
      const isApproved = arr.find((itm) => itm?.status === "approved")
      const isPending = arr.find((itm) => itm?.status === "pending")
      const isRejected = arr.find((itm) => itm?.status === "rejected")
      if(!isApproved){
        arr.push({status: "approved", percentage: 0})
      }
      if(!isPending){
        arr.push({status: "pending", percentage: 0})
      }
      if(!isRejected){
        arr.push({status: "rejected", percentage: 0})
      }
      setCurrentData(arr)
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
          {currentData && currentData?.length > 0
            ? currentData?.map((item) => {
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
        </Box>
      </Box>
    </>
  );
};

export default BookingsGraph;
