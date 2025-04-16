import { WhatsApp } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Grid,
  TextField,
  Typography,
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
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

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

  const [expandedAccordion, setExpandedAccordion] = useState(null);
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
          flexWrap: "wrap",
          rowGap: 2,
          mb: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                fontSize: "2.1rem",
                "@media(max-width: 600px)": {
                  fontSize: "1.5rem",
                },
              }}
            >
              Bookings
            </Typography>
            <Breadcrumbs />
          </Box>

          {auth?.role !== "sup_admin" &&
            auth?.role !== "sr_manager" &&
            booking?.status && (
              <Box
                sx={{
                  fontWeight: 600,
                  textTransform: "capitalize",
                  color:
                    booking.status === "pending"
                      ? "blue"
                      : booking.status === "approved"
                      ? "green"
                      : booking.status === "rejected"
                      ? "red"
                      : "text.secondary",
                }}
              >
                {booking.status}
              </Box>
            )}
        </Box>

        {!isFetching &&
          booking &&
          (auth?.role === "sup_admin" || auth?.role === "sr_manager") && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              {booking.status === "rejected" && (
                <Button
                  variant="contained"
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
              )}

              {booking.status === "approved" && (
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#D5F2D6",
                    border: "1px solid #04CD18",
                    py: "8px",
                    px: "45px",
                    color: "#04CD18",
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
              )}

              {booking.status !== "approved" &&
                booking.status !== "rejected" && (
                  <>
                    <Button
                      onClick={() => handleDialogOpen("reject")}
                      variant="contained"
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
                      sx={{
                        bgcolor: "#D5F2D6",
                        border: "1px solid #04CD18",
                        py: "8px",
                        px: "45px",
                        color: "#04CD18",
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
                  </>
                )}
            </Box>
          )}
      </Box>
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
        <Grid item xs={12} md={12}>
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
                        display: "none",
                      },
                      "@media(max-width: 600px)": {
                        display: "inline-block",
                      },
                    }}
                    disabled={isPayout}
                    onClick={handleClickOpen}
                  >
                    Payout
                  </Button>
                </Grid>
              )}

            <Grid item xs={12} md={12} sx={{ mt: "0.8rem" }}>
              <Grid
                container
                columnSpacing={2}
                rowSpacing={3}
                sx={{
                  alignItems: "flex-start",
                }}
              >
                {booking?.ownerShipDetails?.length > 0 && (
                  <Grid
                    item
                    xs={12}
                    sx={{
                      display: "flex",
                      justifyContent: "center",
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
                )}

                {booking?.ownerShipDetails?.map((owner, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Accordion>
                      {/* <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography
                          sx={{
                            fontWeight: 500,
                            fontSize: { xs: "14px", sm: "1.4rem" },
                          }}
                        >
                          Client Info {index + 1}
                        </Typography>
                      </AccordionSummary> */}
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        sx={{
                          minHeight: 56, // ✅ consistent height
                          "& .MuiAccordionSummary-content": {
                            margin: 0, // remove vertical spacing
                            display: "flex",
                            alignItems: "center",
                          },
                        }}
                      >
                        <Typography
                          noWrap // ✅ prevent wrapping
                          sx={{
                            fontWeight: 600,
                            fontSize: { xs: "14px", sm: "1.3rem" },
                            width: "100%", // makes the text space predictable
                          }}
                        >
                          Client Info {index + 1}
                        </Typography>
                      </AccordionSummary>

                      <AccordionDetails>
                        <Grid container spacing={2}>
                          {/* Basic Info */}
                          {[
                            { label: "Client Name", value: owner.clientName },
                            { label: "Client Email", value: owner.clientEmail },
                            {
                              label: "Client Mobile",
                              value: owner.clientMobile,
                            },
                            { label: "Address", value: owner.address },
                            {
                              label: "Passport Number",
                              value: owner.passportNumber,
                            },
                          ].map((field, idx) => (
                            <React.Fragment key={idx}>
                              <Grid item xs={6}>
                                <Typography
                                  fontSize={{
                                    xs: "12px",
                                    sm: "1rem",
                                    md: "1.2rem",
                                  }}
                                >
                                  {field.label}
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography
                                  fontSize={{
                                    xs: "12px",
                                    sm: "1rem",
                                    md: "1.2rem",
                                  }}
                                >
                                  :&nbsp;
                                  <Box component="span">
                                    {field.value || "N/A"}
                                  </Box>
                                </Typography>
                              </Grid>
                            </React.Fragment>
                          ))}

                          {/* Document Links */}
                          {[
                            { label: "Passport", value: owner.passport },
                            { label: "Passport 2", value: owner.passport2 },
                            { label: "Emirates ID", value: owner.emiratesID },
                            {
                              label: "Emirates ID 2",
                              value: owner.emiratesID2,
                            },
                            { label: "Visa", value: owner.visa },
                            { label: "Visa 2", value: owner.visa2 },
                          ].map((doc, idx) => (
                            <React.Fragment key={idx}>
                              <Grid item xs={6}>
                                <Typography
                                  fontSize={{
                                    xs: "12px",
                                    sm: "1rem",
                                    md: "1.2rem",
                                  }}
                                >
                                  {doc.label}
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                {doc.value ? (
                                  <>
                                    :&nbsp;
                                    <img
                                      src={ImageReviewIcon}
                                      alt="imagereview"
                                      style={{
                                        height: 30,
                                        width: 30,
                                        cursor: "pointer",
                                      }}
                                      onClick={() =>
                                        handleReviewOpen(doc.value)
                                      }
                                    />
                                  </>
                                ) : (
                                  <Typography
                                    fontSize={{
                                      xs: "12px",
                                      sm: "1rem",
                                      md: "1.2rem",
                                    }}
                                  >
                                    :&nbsp;N/A
                                  </Typography>
                                )}
                              </Grid>
                            </React.Fragment>
                          ))}
                        </Grid>
                      </AccordionDetails>
                    </Accordion>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* ///////////////////////unit details/////////////////// */}
            <Grid item xs={12}>
              <Box
                sx={{
                  borderBottom: {
                    xs: `1px solid ${BORDER_COLOR}`,
                    md: `2px solid ${BORDER_COLOR}`,
                  },
                  width: "fit-content",
                  // py: { xs: "0rem", md: "0rem" },
                  fontWeight: 500,
                  fontSize: { xs: "1rem", sm: "1rem", md: "1.6rem" },
                }}
              >
                Unit Details
              </Box>

              <Grid container spacing={2} sx={{ mt: 0 }}>
                <Grid item xs={12} md={6}>
                  <Grid container spacing={2}>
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
                      xs={5}
                      sx={{
                        fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      }}
                    >
                      Developer Name
                    </Grid>
                    <Grid
                      item
                      xs={7}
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
                      xs={5}
                      sx={{
                        fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      }}
                    >
                      Relationship Manager
                    </Grid>
                    <Grid
                      item
                      xs={7}
                      sx={{
                        fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      : <Box>{booking?.relationshipManager ?? "NA"}</Box>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Grid container rowSpacing={3}>
                    <Grid
                      item
                      xs={12}
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: "12px", sm: "1rem", md: "1.5rem" },
                        mt: 0,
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
                      xs={5}
                      sx={{
                        fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      }}
                    >
                      Status
                    </Grid>
                    <Grid
                      item
                      xs={7}
                      sx={{
                        fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      :{" "}
                      <Box>
                        {bookingEntryStatusObj[booking?.inputStatus] || "NA"}
                      </Box>
                    </Grid>

                    {booking?.paymentStatus && (
                      <>
                        <Grid
                          item
                          xs={5}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          }}
                        >
                          Payment Status
                        </Grid>
                        <Grid
                          item
                          xs={7}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          :{" "}
                          <Box>
                            {paymentStatusObj[booking?.paymentStatus] || "NA"}
                          </Box>
                        </Grid>
                      </>
                    )}

                    {booking?.remarks && (
                      <>
                        <Grid
                          item
                          xs={5}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          }}
                        >
                          Remarks
                        </Grid>
                        <Grid
                          item
                          xs={7}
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
              </Grid>
            </Grid>

            <Grid container spacing={4} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Grid container rowSpacing={2}>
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
                      Project Information
                    </Box>
                  </Grid>

                  {[
                    ["Project Name", booking?.projectName],
                    ["Unit Number", booking?.unit],
                    ["Area SQFT", booking?.areaSQFT],
                    ["Total Price", booking?.total],
                    ["Type of Property", booking?.typeOfProperty],
                    ["Booking Details", booking?.propertyDetails],
                    ["Booking Date", formatDate(booking?.date)],
                  ].map(([label, value]) => (
                    <React.Fragment key={label}>
                      <Grid
                        item
                        xs={5}
                        sx={{
                          fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                        }}
                      >
                        {label}
                      </Grid>
                      <Grid
                        item
                        xs={7}
                        sx={{
                          fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        : <Box>{value || "NA"}</Box>
                      </Grid>
                    </React.Fragment>
                  ))}
                </Grid>
              </Grid>

              <Grid item xs={12} md={6}>
                <Grid container rowSpacing={2}>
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
                      Other Details
                    </Box>
                  </Grid>

                  {/* Fields */}
                  {[
                    ["Source", lead?.name],

                    ["Type", leadTypeObj[lead?.type] || "NA"],
                    [
                      "Whatsapp Link",
                      lead?.whatsapp ? (
                        <Link target="_blank" to={lead?.whatsapp}>
                          <WhatsApp
                            sx={{ color: "#25d366", fontSize: "1.3rem" }}
                          />
                        </Link>
                      ) : (
                        "NA"
                      ),
                    ],

                    ["Country", booking?.meeting?.clientCountry || "NA"],
                    [
                      "Other Documents",
                      booking?.otherDocs?.length > 0 ? (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          {booking.otherDocs.map((item) => (
                            <img
                              src={ImageReviewIcon}
                              key={item}
                              alt="imagereview"
                              style={{
                                height: 30,
                                width: 30,
                                cursor: "pointer",
                              }}
                              onClick={() => handleReviewOpen(item)}
                            />
                          ))}
                        </Box>
                      ) : (
                        "NA"
                      ),
                    ],
                    [
                      "Booking Form",
                      booking?.bookingForm ? (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          {/* {booking.otherDocs.map((item) => ( */}
                          <img
                            src={ImageReviewIcon}
                            key={booking?.bookingForm}
                            alt="imagereview"
                            style={{
                              height: 30,
                              width: 30,
                              cursor: "pointer",
                            }}
                            onClick={() =>
                              handleReviewOpen(booking?.bookingForm)
                            }
                          />
                          {/* ))} */}
                        </Box>
                      ) : (
                        "NA"
                      ),
                    ],
                  ].map(([label, value]) => (
                    <React.Fragment key={label}>
                      <Grid
                        item
                        xs={5}
                        sx={{
                          fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                        }}
                      >
                        {label}
                      </Grid>
                      <Grid
                        item
                        xs={7}
                        sx={{
                          fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        : <Box>{value}</Box>
                      </Grid>
                    </React.Fragment>
                  ))}
                </Grid>
                {/* <Grid
                  item
                  xs={5}
                  sx={{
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
                            style={{
                              height: 30,
                              width: 30,
                              cursor: "pointer",
                            }}
                            onClick={() => handleReviewOpen(item)}
                          />
                        ))
                      : null}
                  </Box>
                </Grid> */}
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
                        display: "inline-block",
                      },
                      "@media(max-width: 600px)": {
                        display: "none",
                      },
                    }}
                    onClick={handleClickOpen}
                    disabled={isPayout}
                  >
                    Payout
                  </Button>
                </Grid>
              )}
          </Grid>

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

          <Grid container spacing={2} sx={{ mt: 4 }}>
            <Grid
              item
              xs={12}
              sx={{
                fontWeight: 700,
                fontSize: { xs: "1rem", sm: "1.2rem", md: "1.6rem" },
                my: { xs: 2, md: 3 },
                display: "flex",
                justifyContent: "center",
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

            <Grid item xs={12}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={12}
                      sx={{ fontWeight: 600, fontSize: "1.3rem" }}
                    >
                      <Box
                        sx={{
                          borderBottom: `2px solid ${BORDER_COLOR}`,
                          width: "fit-content",
                        }}
                      >
                        Payment Plans
                      </Box>
                    </Grid>

                    {[
                      ["Payment Plan", booking?.paymentPlan],
                      ["Mode of Payment", paymentModeObj[booking?.paymentMode]],
                      ["Token Paid", booking?.token ? "Paid" : "UnPaid"],
                      ["Booking Amount", booking?.bookingAmount],
                      [
                        "Client Loyalty",
                        `${booking?.clientLoyalty} (${booking?.clientLoyaltyPerc}%)`,
                      ],
                      [
                        "Broker Referral",
                        `${booking?.brokerReferral} (${booking?.brokerReferralPerc}%)`,
                      ],
                    ].map(([label, value]) => (
                      <React.Fragment key={label}>
                        <Grid
                          item
                          xs={5}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          }}
                        >
                          {label}
                        </Grid>
                        <Grid
                          item
                          xs={7}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          : <Box>{value}</Box>
                        </Grid>
                      </React.Fragment>
                    ))}

                    <Grid
                      item
                      xs={5}
                      sx={{
                        fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                      }}
                    >
                      Proof of Payment
                    </Grid>
                    <Grid item xs={7}>
                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                        {booking?.paymentProof && (
                          <img
                            src={ImageReviewIcon}
                            alt="proof1"
                            style={{ height: 30, width: 30, cursor: "pointer" }}
                            onClick={() =>
                              handleReviewOpen(booking?.paymentProof)
                            }
                          />
                        )}
                        {booking?.paymentProof2 && (
                          <img
                            src={ImageReviewIcon}
                            alt="proof2"
                            style={{ height: 30, width: 30, cursor: "pointer" }}
                            onClick={() =>
                              handleReviewOpen(booking?.paymentProof2)
                            }
                          />
                        )}
                        {booking?.paymentProofArr?.map((img, i) => (
                          <img
                            key={i}
                            src={ImageReviewIcon}
                            alt={`proof-${i}`}
                            style={{ height: 30, width: 30, cursor: "pointer" }}
                            onClick={() => handleReviewOpen(img)}
                          />
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={12}
                      sx={{ fontWeight: 600, fontSize: "1.3rem" }}
                    >
                      <Box
                        sx={{
                          borderBottom: `2px solid ${BORDER_COLOR}`,
                          width: "fit-content",
                        }}
                      >
                        Commission Information
                      </Box>
                    </Grid>

                    {[
                      [
                        "Gross Revenue",
                        `${booking?.commission} (${booking?.commissionPerc}%)`,
                      ],
                      [
                        "Net Revenue",
                        booking?.commission -
                          (booking?.clientLoyalty + booking?.brokerReferral),
                      ],
                    ].map(([label, value]) => (
                      <React.Fragment key={label}>
                        <Grid
                          item
                          xs={5}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          }}
                        >
                          {label}
                        </Grid>
                        <Grid
                          item
                          xs={7}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          : <Box>{value}</Box>
                        </Grid>
                      </React.Fragment>
                    ))}
                  </Grid>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={12}
                      sx={{ fontWeight: 600, fontSize: "1.3rem" }}
                    >
                      <Box
                        sx={{
                          borderBottom: `2px solid ${BORDER_COLOR}`,
                          width: "fit-content",
                        }}
                      >
                        Agents and Their Revenue
                      </Box>
                    </Grid>

                    {booking?.agents?.map((agent) => (
                      <React.Fragment key={agent?._id}>
                        <Grid
                          item
                          xs={6}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                          }}
                        >
                          {agent?.name}
                        </Grid>
                        <Grid
                          item
                          xs={6}
                          sx={{
                            fontSize: { xs: "12px", sm: "1rem", md: "1.2rem" },
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          :{" "}
                          <Box>
                            {agent?.commission} ({agent?.commissionPerc}%)
                          </Box>
                        </Grid>
                      </React.Fragment>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>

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
