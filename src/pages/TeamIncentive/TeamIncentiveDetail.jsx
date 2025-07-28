import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import IncentiveCard from "../../components/IncentiveCard";
import {
  useGetIncentiveDetailsByIdQuery,
  useGetTeamIncentiveDetailsByIdQuery,
} from "../../store/services/incentiveDetails";
import { userTypeArr } from "../../utils/menuItems";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { teamIncentiveList } from "../../store/services/Incentive";
import ConfirmDialog from "../../components/ConfirmDialog";
import { formatDate, formatTime } from "../../utils/commonMethods";

const TeamIncentiveDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { auth } = useSelector((state) => state.auth);
  const { data: incentive } = useGetTeamIncentiveDetailsByIdQuery(id);
  const isAdmin = auth?.role === "sup_admin" || auth?.role === "sub_admin";
  const [loading, setLoading] = useState(false);
  const [openPayout, setOpenPayout] = useState(false);

  const handlePayout = async () => {
    setOpenPayout(true);
    setLoading(true);
    // console.log("data", id);
    try {
      const { data } = await API_AXIOS.post(`${Apis.teamIncentive}/${id}/pay`);
      dispatch(teamIncentiveList.util.invalidateTags(["teamIncentiveList"]));
      toast.success(data);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setOpenPayout(false);
    setLoading(false);
  };

  const statusObj = {
    in_progress: "In Progress",
    ready_to_go: "Ready To Go",
    paid_out: "Paid Out",
  };

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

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
            Team Incentive Detail
            <Breadcrumbs />
          </Box>
        </Box>

        <Box>
          {isAdmin && incentive?.data?.status === "ready_to_go" && (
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
                {incentive?.data?.userId?.name}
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
                    (item) => item.value === incentive?.data?.userId?.role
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
                {statusObj?.[incentive?.data.status] ?? "N/A"}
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
                {incentive?.data?.incentiveAmount}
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
                {incentive?.data?.paidAmount}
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
                  incentive?.data?.incentiveAmount -
                    incentive?.data?.paidAmount || "0"
                  // : "0"
                }
              </span>
            </span>
          </Typography>
        </Grid>

        {incentive?.data?.slabAchieved && (
          <>
            <Typography
              variant="body1"
              sx={{
                ml: "10px",
                mt: "40px",
                mb: "20px",
                fontSize: "20px",
                fontWeight: 500,
                textAlign: "left",
                width: "200px", // Full width to make it responsive
                borderBottom: "1px solid #FFC857",
              }}
            >
              Slab Archived
            </Typography>
            <Grid item xs={12} ml={"10px"} mb={"20px"}>
              <Typography
                variant="body1"
                sx={{
                  //   fontWeight: 500,
                  //   fontSize: "16px",
                  display: "flex",
                  gap: 26.8,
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
                  From
                </span>
                <span>
                  <span>:</span> {/* Colon with margin */}
                  <span style={{ marginLeft: "10px" }}>
                    {incentive?.data?.slabAchieved?.from || "0"}
                  </span>
                </span>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  //   fontWeight: 500,
                  //   fontSize: "16px",
                  display: "flex",
                  gap: 29.5,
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
                  To
                </span>
                <span>
                  <span>:</span> {/* Colon with margin */}
                  <span style={{ marginLeft: "10px" }}>
                    {incentive?.data?.slabAchieved?.to || "N/A"}
                  </span>
                </span>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  //   fontWeight: 500,
                  //   fontSize: "16px",
                  display: "flex",
                  gap: 23,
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
                  Incentive
                </span>
                <span>
                  <span>:</span> {/* Colon with margin */}
                  <span style={{ marginLeft: "10px" }}>
                    {incentive?.data?.slabAchieved?.incentive || "0"}
                  </span>
                </span>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  //   fontWeight: 500,
                  //   fontSize: "16px",
                  display: "flex",
                  gap: 27.3,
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
                  Quat
                </span>
                <span>
                  <span>:</span> {/* Colon with margin */}
                  <span style={{ marginLeft: "10px" }}>
                    {incentive?.data?.slabAchieved?.quat || "0"}
                  </span>
                </span>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  //   fontWeight: 500,
                  //   fontSize: "16px",
                  display: "flex",
                  gap: 25,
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
                  Annual
                </span>
                <span>
                  <span>:</span> {/* Colon with margin */}
                  <span style={{ marginLeft: "10px" }}>
                    {incentive?.data?.slabAchieved?.annual || "0"}
                  </span>
                </span>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  //   fontWeight: 500,
                  //   fontSize: "16px",
                  display: "flex",
                  gap: 12,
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
                  Consecutive Months
                </span>
                <span>
                  <span>:</span> {/* Colon with margin */}
                  <span style={{ marginLeft: "10px" }}>
                    {incentive?.data?.slabAchieved?.consecutiveMonths || "0"}
                  </span>
                </span>
              </Typography>
            </Grid>
          </>
        )}

        <Box sx={{ width: "100%", height: "40px" }}></Box>

        <Typography
          variant="body1"
          sx={{
            ml: "10px",
            mt: "40px",
            mb: "20px",
            fontSize: "20px",
            fontWeight: 500,
            textAlign: "left",
            width: "350px", // Full width to make it responsive
            borderBottom: "1px solid #FFC857",
          }}
        >
          Team Incentive BreakDown
        </Typography>
        <Grid item xs={12}>
          {incentive?.data?.bookingBreakdown &&
          incentive?.data?.bookingBreakdown.length > 0 ? (
            incentive?.data?.bookingBreakdown.map((pay, index) => {
              return (
                <Grid container spacing={2} key={index}>
                  <Grid item xs={12}>
                    <Grid item xs={8} sm={8} mb={2}>
                      <IncentiveCard
                        TIincentive={pay?.amount}
                        lead={pay?.bookingId?.clientName}
                        project={pay?.bookingId?.projectName}
                        id={pay?.bookingId?._id}
                        pay={false}
                      />
                    </Grid>
                  </Grid>
                </Grid>
              );
            })
          ) : (
            <Typography
              variant="body2"
              sx={{
                color: "#888",
                fontSize: "16px",
                textAlign: "center",
                marginTop: "2%",
              }}
            >
              No data found
            </Typography>
          )}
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
          {incentive?.data?.distributions &&
          incentive?.data?.distributions.length > 0 ? (
            incentive?.data?.distributions.map((pay, index) => {
              return (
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
              );
            })
          ) : (
            <Typography
              variant="body2"
              sx={{
                color: "#888",
                fontSize: "16px",
                textAlign: "center",
                marginTop: "2%",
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

export default TeamIncentiveDetails;
