import { Box, Button, Grid, Typography } from "@mui/material";
import React from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import IncentiveCard from "../../components/IncentiveCard";
import { useGetIncentiveDetailsByIdQuery } from "../../store/services/incentiveDetails";
import { userTypeArr } from "../../utils/menuItems";

const IncentiveDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { data: incentive } = useGetIncentiveDetailsByIdQuery(id);

  // const incentiveData = {
  //   paidIncentive: 0,
  //   _id: "677d1e3be26cc5ec93f9bf27",
  //   userId: {
  //     _id: "65cc6bcfafbd070ad666d94a",
  //     name: "Shubhangi Upreti",
  //     email: "shubhangi@swavishsoftware.com",
  //     role: "assistant_manager",
  //   },
  //   totalRevenue: 37500,
  //   totalIncentive: 7500,
  //   status: "unpaid",
  //   month: 0,
  //   year: 2025,
  //   pendingBookings: [],
  //   isCalculated: true,
  //   bookings: [
  //     {
  //       bookingId: {
  //         _id: "677d1bccef1e758d7c44d1d4",
  //         projectName: "Project",
  //         lead: "66b465df85bf15e8fcacf0a5",
  //         clientName: "Javed",
  //         clientEmail: "dev1@swavishsoftware.com",
  //         clientMobile: "971-6397506060",
  //       },
  //       revenue: 37500,
  //       isCalculated: false,
  //       _id: "677d1e3be26cc5ec93f9bf28",
  //     },
  //     {
  //       bookingId: {
  //         _id: "677d1bccef1e758d7c44d1d4",
  //         projectName: "Project 1",
  //         lead: "66b465df85bf15e8fcacf0a5",
  //         clientName: "Dhananjay",
  //         clientEmail: "dev1@swavishsoftware.com",
  //         clientMobile: "971-6397506060",
  //       },
  //       revenue: 37500,
  //       isCalculated: false,
  //       _id: "677d1e3be26cc5ec93f9bf28",
  //     },
  //     {
  //       bookingId: {
  //         _id: "677d1bccef1e758d7c44d1d4",
  //         projectName: "Project 3",
  //         lead: "66b465df85bf15e8fcacf0a5",
  //         clientName: "Soud",
  //         clientEmail: "dev1@swavishsoftware.com",
  //         clientMobile: "971-6397506060",
  //       },
  //       revenue: 37500,
  //       isCalculated: false,
  //       _id: "677d1e3be26cc5ec93f9bf28",
  //     },
  //   ],
  //   distributions: [],
  //   createdAt: "2025-01-07T12:29:47.714Z",
  //   updatedAt: "2025-01-07T12:31:29.332Z",
  //   __v: 1,
  // };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "baseline", gap: 2 }}>
          <Box
            sx={{
              fontWeight: 900,
              fontSize: "2.1rem",
              "@media(max-width: 600px)": {
                fontSize: "1.5rem",
              },
            }}
          >
            Bookings
            <Breadcrumbs />
          </Box>
        </Box>
        <Button
          variant="contained"
          color="error"
          sx={{
            bgcolor: "#BFBFBF",
            border: "1px solid #BFBFBF",
            fontWeight: "bold",
            py: "8px",
            px: "45px",
            color: "#000000",
            "&:hover": {
              bgcolor: "#BFBFBF",
            },
            "@media(max-width: 600px)": {
              py: "2px",
              px: "20px",
            },
          }}
        >
          Payout
        </Button>
      </Box>
      <Grid
        container
        sx={{
          bgcolor: "#FCFAFA",
          mt: 2,
          py: "2rem",
          px: "1.8rem",
          spacing: 3,
          borderRadius: 2,
          "@media(max-width: 600px)": {
            py: "1rem",
            px: "1rem",
          },
        }}
      >
        <Grid item xs={12} ml={"10px"} mb={"20px"}>
          <Typography
            variant="body1"
            sx={{
              display: "flex",
              gap: 24,
              width: "100%",
              mb: "5px",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: "16px",
              }}
            >
              User Name
            </span>
            <span>
              <span style={{ marginLeft: "28px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {incentive?.userId?.name}
              </span>
            </span>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              //   fontWeight: 500,
              //   fontSize: "16px",
              display: "flex",
              gap: 24,
              width: "100%",
              mb: "5px",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: "16px",
              }}
            >
              Total Incentive
            </span>
            <span>
              <span>:</span> {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {incentive?.totalIncentive}
              </span>
            </span>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              //   fontWeight: 500,
              //   fontSize: "16px",
              display: "flex",
              gap: 24,
              width: "100%",
              mb: "5px",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: "16px",
              }}
            >
              Role
            </span>
            <span>
              <span style={{ marginLeft: "78px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {/* {userTypeArr[incentive?.userId?.role]} */}
                {
                  // Find the object with the role that matches the incentive's user role
                  userTypeArr.find(
                    (item) => item.value === incentive?.userId?.role
                  )?.label || "Role not found"
                }
              </span>
            </span>
          </Typography>
        </Grid>

        <Typography
          variant="body1"
          sx={{
            ml: "10px",
            fontSize: "22px",
            fontWeight: 600,
            textAlign: "left",
            width: "180px", // Full width to make it responsive
            borderBottom: "1px solid #FFC857",
          }}
        >
          Bookings
        </Typography>

        <Grid container spacing={3} mt={2}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                ml: "10px",
                mb: "10px",
                fontSize: "22px",
                fontWeight: 400,
                textAlign: "left",
                width: "180px",
                borderBottom: "0.3px solid #FFC857",
              }}
            >
              Closed Booking
            </Typography>
            {/* {incentive?.bookings?.map((booking, index) => (
              <Grid container spacing={2} key={index}>
                <Grid item xs={12}>
                  <IncentiveCard
                    data={incentive}
                    title={"Calculated"}
                    revenue={booking?.revenue}
                    project={booking?.bookingId?.projectName}
                    lead={booking?.bookingId?.clientName}
                    pay={false}
                  />
                </Grid>
              </Grid>
            ))} */}
            {incentive?.bookings && incentive.bookings.length > 0 ? (
              incentive.bookings.map((booking, index) => (
                <Grid container spacing={2} key={index}>
                  <Grid item xs={12}>
                    <IncentiveCard
                      data={incentive}
                      title={"Calculated"}
                      revenue={booking?.revenue}
                      project={booking?.bookingId?.projectName}
                      lead={booking?.bookingId?.clientName}
                      pay={false}
                    />
                  </Grid>
                </Grid>
              ))
            ) : (
              <Typography
                variant="body2"
                sx={{
                  color: "#888",
                  fontSize: "16px",
                  textAlign: "center",
                  marginTop: "25%",
                }}
              >
                No data found
              </Typography>
            )}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                ml: "10px",
                mb: "10px",
                fontSize: "22px",
                fontWeight: 400,
                textAlign: "left",
                width: "190px", // Full width to make it responsive
                borderBottom: "0.3px solid #FFC857",
              }}
            >
              Pending Booking
            </Typography>

            {/* Conditional rendering */}
            {incentive?.pendingBookings &&
            incentive.pendingBookings.length > 0 ? (
              incentive.pendingBookings.map((booking, index) => (
                <Grid container spacing={2} key={index}>
                  <Grid item xs={12}>
                    <IncentiveCard
                      data={incentive}
                      title={"Calculated"}
                      revenue={booking?.revenue}
                      project={booking?.bookingId?.projectName}
                      lead={booking?.bookingId?.clientName}
                      pay={false}
                    />
                  </Grid>
                </Grid>
              ))
            ) : (
              <Typography
                variant="body2"
                sx={{
                  color: "#888",
                  fontSize: "16px",
                  textAlign: "center",
                  marginTop: "25%",
                }}
              >
                No data found
              </Typography>
            )}
          </Grid>
        </Grid>

        <Typography
          variant="body1"
          sx={{
            ml: "10px",
            mt: "40px",
            mb: "20px",
            fontSize: "20px",
            fontWeight: 500,
            textAlign: "left",
            width: "180px", // Full width to make it responsive
            borderBottom: "1px solid #FFC857",
          }}
        >
          Pay Details
        </Typography>
        <Grid item xs={12}>
          <Grid item xs={6} sm={6} mb={2}>
            <IncentiveCard
              revenue="1000"
              project="Project A"
              lead="Lead 1"
              pay={true}
            />
          </Grid>
          <Grid item xs={6} sm={6}>
            <IncentiveCard
              revenue="2000"
              project="Project B"
              lead="Lead 2"
              pay={true}
            />
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default IncentiveDetails;
