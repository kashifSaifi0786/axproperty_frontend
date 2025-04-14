import { WhatsApp } from "@mui/icons-material";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Grid,
  TextField,
} from "@mui/material";
import React, { useCallback, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  bookingEntryStatusObj,
  // developers,
  leadTypeObj,
  paymentModeObj,
  paymentStatus,
  paymentStatusObj,
} from "../../utils/menuItems";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { downloadFile, formatDate } from "../../utils/commonMethods";
import BasicDialog from "../../components/BasicDialog";
import ImageReviewIcon from "../../ImageReviewIcon.svg";
import LoadButton from "../../components/LoadButton";
import { useGetBookingDetailsByIdQuery } from "../../store/services/bookingDetail";
import { bookingsApi } from "../../store/services/booking";
import { useGetCommissionDataQuery } from "../../store/services/commissionData";
import { useGetDashboardBookingQuery } from "../../store/services/bookingDashboard";
import BasicSelect from "../../components/BasicSelect";

// const developerObj = {};

// developers.forEach((item) => {
//   developerObj[item.value] = item.label;
// });

const BookingDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const { developers } = useSelector((state) => state.developers);
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");
  const [openDialog, setOpenDialog] = useState("");
  const [open, setOpen] = useState(false);
  const {
    data: booking,
    isFetching,
    refetch,
  } = useGetBookingDetailsByIdQuery(id);
  const { refetch: commRefetch } = useGetCommissionDataQuery();
  const { refetch: dashBookRefetch } = useGetDashboardBookingQuery();
  let lead = {
    name: booking?.name || booking?.lead?.name || "NA",
    clientName: booking?.clientName || booking?.lead?.clientName || "NA",
    clientEmail: booking?.clientEmail || booking?.lead?.clientEmail || "NA",
    clientMobile: booking?.clientMobile || booking?.lead?.clientMobile || "NA",
    comments: booking?.comments || booking?.lead?.comments || "NA",
    type: booking?.type || booking?.lead?.type || "NA",
    whatsapp: booking?.whatsapp || booking?.lead?.whatsapp || "NA",
  };
  const [isPayout, setIsPayout] = useState(false);

  console.log("users", booking);

  const BORDER_COLOR = "#FFC857";

  const handleApprove = async (remarks) => {
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.bookingApprovedById}/${booking?._id}`,
        { remarks }
      );

      refetch();
      dispatch(bookingsApi.util.invalidateTags(["Bookings"]));
      commRefetch();
      dashBookRefetch();

      toast.success(data);
    } catch (err) {
      toast.error(err.response.data);
    }
  };

  const handleDialogOpen = (type) => {
    setOpenDialog(type);
  };

  const handleDialogClose = () => {
    setOpenDialog("");
  };

  const handleReject = async (remarks) => {
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.bookingRejectedById}/${booking?._id}`,
        {
          remarks,
        }
      );

      refetch();
      dispatch(bookingsApi.util.invalidateTags(["Bookings"]));
      dashBookRefetch();

      toast.success(data);
    } catch (err) {
      toast.error(err.response.data);
    }
  };

  const handleReviewClose = useCallback(() => {
    setOpenImage(false);
    setUrl("");
  }, []);

  const handleReviewOpen = useCallback((url) => {
    setUrl(url);
    setOpenImage(true);
  }, []);

  const developerName = useMemo(() => {
    return developers?.find((dev) => dev._id === booking?.developer)?.name;
  }, [developers, booking]);

  const handleClickOpen = (lead) => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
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
            Bookings
            <Breadcrumbs />
          </Box>

          {/* Status indicator for low level users */}
          {auth?.role !== "sup_admin" && auth?.role !== "sr_manager" ? (
            booking?.status === "pending" ? (
              <Box sx={{ color: "blue" }}>pending</Box>
            ) : booking?.status === "approved" ? (
              <Box sx={{ color: "green" }}>Approved</Box>
            ) : booking?.status === "rejected" ? (
              <Box sx={{ color: "red" }}>Rejected</Box>
            ) : null
          ) : null}
        </Box>

        {/* Approve buttons for higher level users */}
        {!isFetching &&
        booking &&
        (auth?.role === "sup_admin" || auth?.role === "sr_manager") ? (
          booking?.status === "rejected" ? (
            <Button
              variant="contained"
              color="error"
              sx={{
                bgcolor: "#F2D5D5",
                border: "1px solid #AA0101",
                py: "8px",
                px: "45px",
                color: "#AA0101",
                "&:hover": {
                  bgcolor: "#F2D5D5",
                },
                "@media(max-width: 600px)": {
                  py: "2px",
                  px: "20px",
                },
              }}
            >
              Rejected
            </Button>
          ) : booking?.status === "approved" ? (
            <Button
              variant="contained"
              color="success"
              sx={{
                bgcolor: "#D5F2D6",
                border: "1px solid #04CD18",
                py: "8px",
                px: "45px",
                color: "#04CD18",
                ml: 2,
                "&:hover": {
                  bgcolor: "#D5F2D6",
                },
                "@media(max-width: 600px)": {
                  py: "2px",
                  px: "20px",
                },
              }}
            >
              Approved
            </Button>
          ) : (
            <Box>
              <Button
                onClick={() => handleDialogOpen("reject")}
                variant="contained"
                color="error"
                sx={{
                  bgcolor: "#F2D5D5",
                  border: "1px solid #AA0101",
                  py: "8px",
                  px: "45px",
                  color: "#AA0101",
                  "&:hover": {
                    bgcolor: "#F2D5D5",
                  },
                  "@media(max-width: 600px)": {
                    py: "2px",
                    px: "20px",
                  },
                }}
              >
                Reject
              </Button>
              <Button
                onClick={() => handleDialogOpen("approve")}
                variant="contained"
                color="success"
                sx={{
                  bgcolor: "#D5F2D6",
                  border: "1px solid #04CD18",
                  py: "8px",
                  px: "45px",
                  color: "#04CD18",
                  ml: 2,
                  "&:hover": {
                    bgcolor: "#D5F2D6",
                  },
                  "@media(max-width: 600px)": {
                    py: "2px",
                    px: "20px",
                  },
                }}
              >
                Approve
              </Button>
            </Box>
          )
        ) : null}
      </Box>
      {/* Main */}
      {/* Nested grid */}
      {/* Parent grid */}
      <Grid
        container
        sx={{
          bgcolor: "#FCFAFA",
          mt: 2,
          py: "2rem",
          px: "1.8rem",
          borderRadius: 2,
          position: "relative",
          "@media(max-width: 600px)": {
            py: "1rem",
            px: "1rem",
          },
        }}
      >
        <Grid item xs={12} md={6}>
          {/* Child grid */}
          <Grid container rowSpacing={3}>
            {auth?.role === "sup_admin" &&
              booking?.inputStatus === "executed" &&
              booking?.status === "approved" && (
                <Grid
                  item
                  xs={12}
                  sx={{ display: "flex", justifyContent: "flex-end" }}
                >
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
                      "@media(min-width: 601px)": {
                        display: "none", // Hide this button on larger screens
                      },
                      "@media(max-width: 600px)": {
                        display: "inline-block", // Hide this button on larger screens
                      },
                    }}
                    disabled={isPayout}
                    onClick={handleClickOpen}
                  >
                    Payout
                  </Button>
                </Grid>
              )}

            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 700,
                // my: { xs: "0.5rem", md: "inherit" },
                fontSize: { xs: "1rem", sm: "1rem", md: "1.6rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Client Details
              </Box>
            </Grid>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 400,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
              }}
            >
              <Box
                sx={{
                  fontWeight: 600,
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Client Information
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Source
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{lead.name}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Client Name
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{lead.clientName}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Mobile Number
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              {lead?.clientMobile ? (
                <Link to={`tel:+${lead?.clientMobile}`}>
                  {lead?.clientMobile}
                </Link>
              ) : (
                <Box>NA</Box>
              )}
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Email Address
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              {lead?.clientEmail ? (
                <Link to={`mailto:${lead?.clientEmail}`}>
                  {lead?.clientEmail}{" "}
                </Link>
              ) : null}
            </Grid>

            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Type
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{leadTypeObj[lead?.type] || "NA"}</Box>
            </Grid>

            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Whatsapp Link
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :
              {lead?.whatsapp ? (
                <Box>
                  <Link target="_blank" to={lead?.whatsapp}>
                    <WhatsApp
                      sx={{
                        color: "#25d366",
                        cursor: "pointer",
                        fontSize: "1.3rem",
                      }}
                    />
                  </Link>
                </Box>
              ) : (
                <Box>NA</Box>
              )}
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Comments
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{lead?.comments}</Box>
            </Grid>

            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Address
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.address || "NA"}</Box>
            </Grid>

            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Date of Birth
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.dateOfBirth ? formatDate(booking?.dateOfBirth) : "NA"}
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Country
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.meeting?.clientCountry || "NA"}</Box>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={6}>
          {/* Child grid */}
          {auth?.role === "sup_admin" &&
            booking?.inputStatus === "executed" &&
            booking?.status === "approved" && (
              <Grid
                item
                xs={12}
                sx={{ display: "flex", justifyContent: "flex-end" }}
              >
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
                    "@media(min-width: 601px)": {
                      display: "inline-block", // Hide this button on larger screens
                    },
                    "@media(max-width: 600px)": {
                      display: "none", // Hide this button on larger screens
                    },
                  }}
                  onClick={handleClickOpen}
                  disabled={isPayout}
                >
                  Payout
                </Button>
              </Grid>
            )}
          <Grid container rowSpacing={3}>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 700,
                fontSize: { xs: "1rem", sm: "1rem", md: "1.6rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                  py: { xs: "0.5rem", md: "0rem" },
                }}
              >
                Unit Details
              </Box>
            </Grid>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Developers Information
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Developer Name
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.developer?.name ?? "NA"}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Relationship Manager
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.relationshipManager}</Box>
            </Grid>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
                mt: 2,
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Project Information
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Project Name
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.projectName}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Unit Number
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.unit}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Area SQFT
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.areaSQFT}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Total Price
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.total}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Type of Property
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.typeOfProperty}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Booking Details
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.propertyDetails}</Box>
            </Grid>

            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Booking Date
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{formatDate(booking?.date)}</Box>
            </Grid>
          </Grid>
        </Grid>

        {/* Image Dialog */}
        <BasicDialog
          open={openImage}
          title={"Image Preview"}
          handleClose={handleReviewClose}
        >
          <img src={url} alt="img" style={{ width: 300, height: 300 }} />
          <Button
            size="small"
            variant="contained"
            sx={{ display: "block", ml: "auto" }}
            onClick={() => downloadFile(url)}
          >
            Download
          </Button>
          {/* </Box> */}
        </BasicDialog>
        {/* Confirm dialogs */}
        <BasicDialog
          title={
            openDialog === "reject"
              ? "Reject Booking"
              : openDialog === "approve"
              ? "Approve Booking"
              : null
          }
          open={Boolean(openDialog)}
          handleClose={handleDialogClose}
        >
          {openDialog === "reject" ? (
            <ApproveRejComponent
              buttonColor={"error"}
              confirmLabel={"Reject"}
              handleSubmit={handleReject}
              handleClose={handleDialogClose}
            />
          ) : openDialog === "approve" ? (
            <ApproveRejComponent
              buttonColor={"success"}
              confirmLabel={"Approve"}
              handleSubmit={handleApprove}
              handleClose={handleDialogClose}
            />
          ) : null}
        </BasicDialog>
        <Grid item xs={12} md={6} sx={{ my: 6 }}>
          <Grid container rowSpacing={3}>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
                mt: 2,
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Client Documents
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Passport Number
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.passportNumber || "NA"}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Client Passport
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.passport ? (
                  <>
                    <img
                      src={ImageReviewIcon}
                      alt="imagereview"
                      style={{ height: 30, width: 30, cursor: "pointer" }}
                      onClick={() => handleReviewOpen(booking?.passport)}
                    />
                    {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Download
                      sx={{ fontSize: "1.3rem", cursor: "pointer" }}
                      onClick={() => {
                        downloadFile(booking?.passport);
                      }}
                    />
                    <Visibility
                      sx={{ fontSize: "1.3rem", cursor: "pointer" }}
                      onClick={() => handleReviewOpen(booking?.passport)}
                    />
                  </Box> */}
                  </>
                ) : null}
              </Box>
              <Box>
                {booking?.passport2 ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.passport2)}
                  />
                ) : null}
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Client ID
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.emiratesID ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.emiratesID)}
                  />
                ) : null}
              </Box>
              <Box>
                {booking?.emiratesID2 ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.emiratesID2)}
                  />
                ) : null}
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Client Visa
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.visa ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.visa)}
                  />
                ) : null}
              </Box>
              <Box>
                {booking?.visa2 ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.visa2)}
                  />
                ) : null}
              </Box>
            </Grid>
            {/* other docs */}
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Other Documnents
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.otherDocs?.length > 0
                  ? booking.otherDocs?.map((item) => (
                      <img
                        src={ImageReviewIcon}
                        key={item}
                        alt="imagereview"
                        style={{ height: 30, width: 30, cursor: "pointer" }}
                        onClick={() => handleReviewOpen(item)}
                      />
                    ))
                  : null}
              </Box>
            </Grid>

            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Booking Form
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              {booking?.bookingForm ? (
                <img
                  src={ImageReviewIcon}
                  alt="imagereview"
                  style={{ height: 30, width: 30, cursor: "pointer" }}
                  onClick={() => handleReviewOpen(booking?.bookingForm)}
                />
              ) : null}
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={6} sx={{ my: 6 }}>
          <Grid container rowSpacing={3}>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
                mt: 2,
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Entry Status
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Status
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{bookingEntryStatusObj[booking?.inputStatus] || "NA"}</Box>
            </Grid>

            {booking?.paymentStatus && (
              <>
                <Grid
                  item
                  xs={4}
                  sm={4}
                  md={6}
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                  }}
                >
                  Payment Status
                </Grid>
                <Grid
                  item
                  xs={6}
                  sx={{
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  :{" "}
                  <Box>{paymentStatusObj[booking?.paymentStatus] || "NA"}</Box>
                </Grid>
              </>
            )}

            {booking?.remarks && (
              <>
                <Grid
                  item
                  xs={4}
                  sm={4}
                  md={6}
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                  }}
                >
                  Remarks
                </Grid>
                <Grid
                  item
                  xs={6}
                  sx={{
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  : <Box>{booking?.remarks || "NA"}</Box>
                </Grid>
              </>
            )}
          </Grid>
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", sm: "1rem", md: "1.6rem" },
            my: { xs: 2, md: 3 },
            display: "flex",
            justifyContent: { xs: "inherit", md: "center" },
          }}
        >
          <Box
            sx={{
              borderBottom: {
                xs: `1px solid ${BORDER_COLOR}`,
                md: `2px solid ${BORDER_COLOR}`,
              },
              width: "fit-content",
            }}
          >
            Payment Details
          </Box>
        </Grid>
        <Grid item xs={12} md={4} sx={{ mt: "0.8rem" }}>
          {/* Child grid */}
          <Grid container rowSpacing={3} columnSpacing={1}>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Payment Plans
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Payment Plan
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.paymentPlan}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Mode of Payment
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{paymentModeObj[booking?.paymentMode]}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Token Paid
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.token ? "Paid" : "UnPaid"}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Booking Amount
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              : <Box>{booking?.bookingAmount}</Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Client Loyalty
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.clientLoyalty} ({booking?.clientLoyaltyPerc} %)
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Broker Referral
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.brokerReferral} ({booking?.brokerReferralPerc} %)
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
              }}
            >
              Proof of Payment
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.paymentProof ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.paymentProof)}
                  />
                ) : null}
                {booking?.paymentProofArr?.length > 0
                  ? booking.paymentProofArr?.map((item) => (
                      <img
                        src={ImageReviewIcon}
                        key={item}
                        alt="imagereview"
                        style={{ height: 30, width: 30, cursor: "pointer" }}
                        onClick={() => handleReviewOpen(item)}
                      />
                    ))
                  : null}
              </Box>
              <Box>
                {booking?.paymentProof2 ? (
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{ height: 30, width: 30, cursor: "pointer" }}
                    onClick={() => handleReviewOpen(booking?.paymentProof2)}
                  />
                ) : null}
              </Box>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={4} sx={{ mt: "0.8rem" }}>
          {/* Child grid */}
          <Grid container columnSpacing={1} rowSpacing={3}>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
                // marginTop: { xs: "0.8rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Commission Information
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                p: { xs: "9px" },
              }}
            >
              Gross Revenue
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.commission} ({booking?.commissionPerc} %)
              </Box>
            </Grid>
            <Grid
              item
              xs={4}
              sm={4}
              md={6}
              sx={{
                // fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                p: { xs: "9px" },
              }}
            >
              Net Revenue
            </Grid>
            <Grid
              item
              xs={6}
              sx={{
                fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              :{" "}
              <Box>
                {booking?.commission -
                  (booking?.clientLoyalty + booking?.brokerReferral)}
              </Box>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={4} sx={{ mt: "0.8rem" }}>
          {/* Child grid */}
          <Grid
            container
            columnSpacing={1}
            rowSpacing={3}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Agents and Their Revenue
              </Box>
            </Grid>
            {booking?.agents?.map((agent) => (
              <Grid
                item
                xs={12}
                key={agent?._id}
                // sx={{
                //   display: "flex",
                //   alignItems: "center",
                //   justifyContent: "space-between",
                // }}
              >
                <Grid container spacing={1}>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      // fontWeight: 600,
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    {agent?.name}
                    {/* {users?.find((user) => user._id === agent?._id)?.name} */}
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {agent?.commission} ({agent?.commissionPerc} %)
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            ))}
          </Grid>
        </Grid>
        {/* Update Case section */}
        {booking?.updateCase?.length > 0 && (
          <Grid
            item
            xs={12}
            sx={{
              fontWeight: 600,
              fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
              my: 4,
            }}
          >
            <Box
              sx={{
                borderBottom: {
                  xs: `1px solid ${BORDER_COLOR}`,
                  md: `2px solid ${BORDER_COLOR}`,
                },
                width: "fit-content",
              }}
            >
              Update Case
            </Box>
          </Grid>
        )}
        <Grid item xs={12}>
          <Grid container rowSpacing={2}>
            {booking?.updateCase?.map((item) => (
              <>
                {/* Item Remarks */}
                <Grid
                  item
                  xs={4}
                  md={2}
                  sx={{
                    // fontWeight: 600,
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                  }}
                >
                  Remarks
                </Grid>
                <Grid
                  item
                  xs={8}
                  md={10}
                  sx={{
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  : <Box>{item?.remarks}</Box>
                </Grid>
                {/* Item File */}
                <Grid
                  item
                  xs={4}
                  md={2}
                  sx={{
                    // fontWeight: 600,
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                  }}
                >
                  File
                </Grid>
                <Grid
                  item
                  xs={8}
                  md={10}
                  sx={{
                    fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  :{" "}
                  <Box>
                    {item?.file ? (
                      <img
                        src={ImageReviewIcon}
                        alt="imagereview"
                        style={{ height: 30, width: 30, cursor: "pointer" }}
                        onClick={() => handleReviewOpen(item?.file)}
                      />
                    ) : null}
                  </Box>
                </Grid>
              </>
            ))}
          </Grid>
        </Grid>

        <Grid item xs={12} md={4} sx={{ mt: "0.8rem" }}>
          {/* Child grid */}
          <Grid
            container
            columnSpacing={1}
            rowSpacing={3}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 600,
                fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
              }}
            >
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                }}
              >
                Ownership Details
              </Box>
            </Grid>

            {booking?.ownerShipDetails?.length > 0 &&
              booking.ownerShipDetails.map((owner, index) => (
                <React.Fragment key={index}>
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
                      }}
                    >
                      Owner {index + 1}
                    </Box>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      // fontWeight: 600,
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      p: { xs: "9px" },
                    }}
                  >
                    Client Name
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    : <Box>{owner.clientName || "-"}</Box>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      // fontWeight: 600,
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      p: { xs: "9px" },
                    }}
                  >
                    Client Email
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    : <Box>{owner.clientEmail}</Box>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      // fontWeight: 600,
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      p: { xs: "9px" },
                    }}
                  >
                    Client Mobile
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    : <Box>{owner.clientMobile}</Box>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      // fontWeight: 600,
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      p: { xs: "9px" },
                    }}
                  >
                    Address
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    : <Box>{owner.address}</Box>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      // fontWeight: 600,
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      p: { xs: "9px" },
                    }}
                  >
                    Passport Number
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    : <Box>{owner.passportNumber}</Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    Passport
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {owner?.passport ? (
                        <img
                          src={ImageReviewIcon}
                          alt="imagereview"
                          style={{ height: 30, width: 30, cursor: "pointer" }}
                          onClick={() => handleReviewOpen(booking?.passport)}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    Passport 2
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {owner?.passport2 ? (
                        <img
                          src={ImageReviewIcon}
                          alt="imagereview"
                          style={{ height: 30, width: 30, cursor: "pointer" }}
                          onClick={() => handleReviewOpen(booking?.passport2)}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    Emirates ID
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {owner?.emiratesID ? (
                        <img
                          src={ImageReviewIcon}
                          alt="imagereview"
                          style={{ height: 30, width: 30, cursor: "pointer" }}
                          onClick={() => handleReviewOpen(booking?.emiratesID)}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    Emirates ID 2
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {owner?.emiratesID2 ? (
                        <img
                          src={ImageReviewIcon}
                          alt="imagereview"
                          style={{ height: 30, width: 30, cursor: "pointer" }}
                          onClick={() => handleReviewOpen(booking?.emiratesID2)}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    Visa
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {owner?.visa ? (
                        <img
                          src={ImageReviewIcon}
                          alt="imagereview"
                          style={{ height: 30, width: 30, cursor: "pointer" }}
                          onClick={() => handleReviewOpen(booking?.visa)}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sm={4}
                    md={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                    }}
                  >
                    Visa 2
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :{" "}
                    <Box>
                      {owner?.visa2 ? (
                        <img
                          src={ImageReviewIcon}
                          alt="imagereview"
                          style={{ height: 30, width: 30, cursor: "pointer" }}
                          onClick={() => handleReviewOpen(booking?.visa2)}
                        />
                      ) : null}
                    </Box>
                  </Grid>
                </React.Fragment>
              ))}
          </Grid>
        </Grid>
      </Grid>
      <BasicDialog
        open={open}
        handleClose={handleClose}
        title={"Payment Update"}
        setIsPayout={setIsPayout}
      >
        <PaymentForm handleClose={handleClose} setIsPayout={setIsPayout} />
      </BasicDialog>
    </Box>
  );
};

const ApproveRejComponent = ({
  handleSubmit,
  handleClose,
  confirmLabel,
  buttonColor,
}) => {
  const [value, setValue] = useState("");

  return (
    <>
      <TextField
        value={value}
        onChange={(e) => setValue(e.target.value)}
        multiline
        rows={4}
        size="small"
        label={"Remarks"}
        sx={{ mt: 1, minWidth: { md: 400 } }}
      />
      <Box
        sx={{
          mt: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <Button
          onClick={handleClose}
          color="primary"
          variant="contained"
          size="small"
        >
          Close
        </Button>
        <LoadButton
          onClick={() => {
            handleSubmit(value);
            handleClose();
          }}
          color={buttonColor || "custom"}
          variant="contained"
          size="small"
        >
          {confirmLabel || "Submit"}
        </LoadButton>
      </Box>
    </>
  );
};

const PaymentForm = ({ handleClose, setIsPayout }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [payment, setPayment] = useState("");
  // const { data } = useGetAssignUsersQuery(srManager);

  const handleChange = (e) => {
    setPayment(e.target.value);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(`${Apis.bookingPayment}/${id}`, {
        paymentStatus: payment,
      });
      // setRowSelectionModel([]);
      // dispatch(getProjects());
      // dispatch(projectsList.util.invalidateTags(["Projects"]));
      toast.success(data);
      handleClose(false);
      setIsPayout(true);
      // setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minWidth: "20rem",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        py: 1,
      }}
    >
      {auth?.role === "sup_admin" || auth?.role === "sub_admin" ? (
        <BasicSelect
          label={"Payment Status"}
          items={paymentStatus}
          name="inputStatus"
          size="small"
          value={payment}
          handleChange={handleChange}
        />
      ) : null}

      <Button disabled={loading} onClick={handleSubmit}>
        {loading ? <CircularProgress size={24} /> : "Save"}
      </Button>
    </Box>
  );
};

export default BookingDetails;
