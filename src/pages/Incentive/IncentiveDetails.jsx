import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import IncentiveCard from "../../components/IncentiveCard";
import { useGetIncentiveDetailsByIdQuery } from "../../store/services/incentiveDetails";
import { userTypeArr } from "../../utils/menuItems";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { incentiveList } from "../../store/services/Incentive";
import ConfirmDialog from "../../components/ConfirmDialog";
import { formatDate, formatTime } from "../../utils/commonMethods";

const IncentiveDetails = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { id } = useParams();
  const { data: incentive } = useGetIncentiveDetailsByIdQuery(id);
  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";
  const [loading, setLoading] = useState(false);
  const [openPayout, setOpenPayout] = useState(false);
  // console.log("payoutId", id);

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

  const handlePayout = async () => {
    setOpenPayout(true);
    setLoading(true);
    console.log("data", id);
    try {
      const { data } = await API_AXIOS.post(`${Apis.incentivePayout}/${id}`);
      console.log("data", data);
      dispatch(incentiveList.util.invalidateTags(["Incentives"]));
      toast.success(data);
      setOpenPayout(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };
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
            Incentive
            <Breadcrumbs />
          </Box>
        </Box>
        {isAdmin && (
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
            onClick={() => setOpenPayout(true)}
          >
            Payout
          </Button>
        )}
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
                // fontSize: "16px",
                ml: "10px",
              }}
            >
              Status
            </span>
            <span style={{ marginLeft: "64px" }}>
              <span>:</span> {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {incentive?.status?.toUpperCase()}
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
                // fontSize: "16px",
                ml: "10px",
              }}
            >
              Paid Incentive
            </span>
            <span style={{ marginLeft: "3px" }}>
              <span>:</span> {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {incentive?.paidIncentive}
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
                // fontSize: "16px",
                ml: "10px",
              }}
            >
              Total Revenue
            </span>
            <span style={{ marginLeft: "3px" }}>
              <span>:</span> {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {incentive?.totalRevenue}
              </span>
            </span>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              //   fontWeight: 500,
              //   fontSize: "16px",
              display: "flex",
              gap: 21,
              width: "100%",
              mb: "5px",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                // fontSize: "16px",
                ml: "10px",
              }}
            >
              Amount to be pay
            </span>
            <span>
              <span>:</span> {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>
                {
                  // incentive?.totalIncentive && incentive?.paidIncentive
                  incentive?.totalIncentive - incentive?.paidIncentive || "0"
                  // : "0"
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
                      id={booking?.bookingId?._id}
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
                      id={booking?.bookingId?._id}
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
          {incentive?.distributions && incentive.distributions.length > 0 ? (
            incentive.distributions.map((pay, index) => (
              <Grid container spacing={2} key={index}>
                <Grid item xs={12}>
                  <Grid item xs={8} sm={8} mb={2}>
                    <IncentiveCard
                      revenue={pay?.amount}
                      project={`${formatDate(pay?.createdAt)}, ${
                        formatTime(pay?.createdAt) || "0"
                      }`}
                      lead={pay?.userId?.name}
                      pay={true}
                    />
                  </Grid>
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
      <ConfirmDialog
        open={openPayout}
        title={`Are you sure, you want to Payout`}
        actionButtonLabel={"Confirm"}
        handleConfirm={handlePayout}
        loading={loading}
        handleClose={() => setOpenPayout(false)}
      />
    </Box>
  );
};

export default IncentiveDetails;
