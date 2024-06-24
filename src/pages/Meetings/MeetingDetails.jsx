import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { Map, WhatsApp } from "@mui/icons-material";
import { meetingStatus, userTypes } from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import Reschedule from "../../components/Meeting/Reschedule";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Conduct from "../../components/Meeting/Conduct";
import dayjs from "dayjs";
import OtpVerify from "../../components/Meeting/OtpVerify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useGetMeetingDetailsByIdQuery } from "../../store/services/meetingDetail";

const MeetingDetails = () => {
  const { id } = useParams();
  const [openConduct, setOpenConduct] = useState(false);
  const [followUpId, setFollowUpId] = useState("");
  const [token, setToken] = useState("");
  const todayDate = dayjs(Date.now()).format("DD/MM/YYYY");
  const [openreschedule, setRescheduleopen] = useState(false);
  const [openOtpVerify, setOpenOtpVerify] = useState(false);
  // const { meetings } = useSelector((state) => state.meetings);
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const { data: meeting, refetch } = useGetMeetingDetailsByIdQuery(id);
  // const meeting = useSelector((state) =>
  //   state.meetings.meetings.find((meet) => meet._id === id)
  // );

  const rescheduleopen = () => {
    setRescheduleopen(true);
  };

  const rescheduleClose = () => {
    setRescheduleopen(false);
  };

  const handleConductOpen = (token) => {
    setOpenConduct(true);
    setToken(token);

    //remove this code when otp service is regain
    setFollowUpId(token);
  };

  const handleConductClose = () => {
    setOpenConduct(false);
    setFollowUpId("");
  };

  const handleOtpVerifyOpen = async (_id) => {
    try {
      await API_AXIOS.post(`${Apis.meetingOtpGenerate}/${id}`);
      setFollowUpId(_id);
      setOpenOtpVerify(true);
    } catch (err) {
      console.log("err", err);
    }
  };
  const handleOtpVerifyClose = () => {
    setOpenOtpVerify(false);
  };

  return (
    <Box>
      <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.5rem", md: "2.1rem" },
            }}
          >
            Meeting Details
            <Breadcrumbs />
          </Box>

          {auth?._id === meeting?.createdBy?._id ? (
            <Link to={`/bookings/addBooking?type=meeting&id=${meeting?._id}`}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#BFBFBF",
                  color: "black",
                  fontWeight: "bold",
                  "&:hover": { bgcolor: "#BFBFBF" },
                  "@media(max-width: 600px)": {
                    width: "118px",
                    height: "40px",
                    padding: "3px",
                    fontSize: "11px",
                  },
                }}
              >
                Convert to Booking
              </Button>
            </Link>
          ) : null}
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Client Details
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Client Name
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{meeting?.lead?.clientName}</Box>
          </Grid>
          {meeting?.lead?.clientMobile && (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "0.8rem",
                  },
                }}
              >
                Mobile Number
              </Grid>
              <Grid
                item
                xs={8}
                md={10}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "@media(max-width: 600px)": {
                    fontSize: "0.8rem",
                  },
                }}
              >
                :{" "}
                <Link to={`tel:+${meeting?.lead?.clientMobile}`}>
                  {meeting?.lead?.clientMobile}
                </Link>
              </Grid>
            </>
          )}
          {meeting?.lead?.clientEmail && (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "0.8rem",
                  },
                }}
              >
                Email Address
              </Grid>
              <Grid
                item
                xs={8}
                md={10}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "@media(max-width: 600px)": {
                    fontSize: "0.8rem",
                  },
                }}
              >
                :{" "}
                <Link to={`mailto:${meeting?.lead?.clientEmail}`}>
                  {meeting?.lead?.clientEmail}{" "}
                </Link>
              </Grid>
            </>
          )}
          {meeting?.lead?.whatsapp && (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "0.8rem",
                  },
                }}
              >
                WhatsApp Link
              </Grid>
              <Grid
                item
                xs={8}
                md={10}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "@media(max-width: 600px)": {
                    fontSize: "0.8rem",
                  },
                }}
              >
                :{" "}
                <Link target="_blank" to={meeting?.lead?.whatsapp}>
                  <WhatsApp sx={{ color: "#25d366", cursor: "pointer" }} />
                </Link>
              </Grid>
            </>
          )}

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Address
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{meeting?.clientAddress}</Box>
          </Grid>
          {/* <Grid item xs={12}></Grid> */}
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            City
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{meeting?.clientCity}</Box>
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Country
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :<Box>{meeting?.clientCountry}</Box>
          </Grid>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Meeting Information
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Product Pitch
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :<Box>{meeting?.productPitch}</Box>
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Created By
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :<Box>{meeting?.createdBy?.name}</Box>
            <span>({userTypes[meeting?.createdBy?.role]})</span>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Agents
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :
            {meeting?.agents?.map((agent) => (
              <Box key={agent}>
                {users?.find((user) => user._id === agent)?.name}
              </Box>
            ))}
          </Grid>

          {/**************RescheduleOpen*****************/}
          <BasicDialog open={openreschedule} handleClose={rescheduleClose}>
            <Reschedule
              id={id}
              handleClose={rescheduleClose}
              title="Resechedule Meeting"
            />
          </BasicDialog>

          {/***************** Conduct popup *****************/}
          <BasicDialog open={openConduct} handleClose={handleConductClose}>
            <Conduct
              id={id}
              followUpId={followUpId}
              token={token}
              handleClose={handleConductClose}
            />
          </BasicDialog>

          {/* ************** Otp Verify *************/}
          <BasicDialog open={openOtpVerify} handleClose={handleOtpVerifyClose}>
            <OtpVerify
              id={id}
              handleClose={handleOtpVerifyClose}
              handleOpenConduct={handleConductOpen}
              handleConductClose={handleConductClose}
            />
          </BasicDialog>

          {/********** meeting details new change*/}
          {meeting?.meetings?.map((data, index) => {
            const isLastMeeting = index === meeting?.meetings?.length - 1;
            return (
              <Grid item key={index} xs={12}>
                <Grid container spacing={2}>
                  {meeting?.meetings.length !== null ? (
                    <Grid
                      item
                      xs={12}
                      sx={{ fontWeight: 600, fontSize: "1.3rem" }}
                    >
                      Meeting {index + 1}
                    </Grid>
                  ) : null}

                  <Grid
                    item
                    xs={4}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "0.8rem",
                      },
                    }}
                  >
                    Date
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :
                    <Typography
                      sx={{
                        "@media(max-width: 600px)": {
                          fontSize: "0.8rem ",
                        },
                      }}
                    >{`${formatDate(data?.scheduleDate)}, ${formatTime(
                      data?.scheduleDate
                    )}`}</Typography>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "0.8rem",
                      },
                    }}
                  >
                    Schedule Location View
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :
                    {/* <Typography
                      sx={{
                        "@media(max-width: 600px)": {
                          fontSize: "0.8rem ",
                        },
                      }}
                    > */}
                    {data.coordinates?.lat && data.coordinates?.lng && (
                      <Link
                        target="_blank"
                        to={`https://www.google.com/maps?q=${data?.coordinates?.lat},${data?.coordinates?.lng}`}
                      >
                        <Map />
                      </Link>
                    )}
                    {/* </Typography> */}
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "0.8rem",
                      },
                    }}
                  >
                    Schedule Location
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :
                    <Typography
                      sx={{
                        "@media(max-width: 600px)": {
                          fontSize: "0.8rem ",
                        },
                      }}
                    >
                      {data?.location}
                    </Typography>
                  </Grid>

                  <Grid
                    item
                    xs={4}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "0.8rem",
                      },
                    }}
                  >
                    Remarks
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :
                    <Typography
                      sx={{
                        "@media(max-width: 600px)": {
                          fontSize: "0.8rem ",
                        },
                      }}
                    >
                      {data?.remarks}
                    </Typography>
                  </Grid>

                  {data.conductCoordinates?.lat &&
                    data.conductCoordinates?.lng && (
                      <>
                        <Grid
                          item
                          xs={4}
                          md={2}
                          sx={{
                            fontWeight: "600",
                            "@media(max-width: 600px)": {
                              fontSize: "0.8rem",
                            },
                          }}
                        >
                          Conduct Location View
                        </Grid>
                        <Grid
                          item
                          xs={8}
                          md={10}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          :
                          <Link
                            target="_blank"
                            to={`https://www.google.com/maps?q=${data?.conductCoordinates?.lat},${data?.conductCoordinates?.lng}`}
                          >
                            <Map />
                          </Link>
                        </Grid>
                      </>
                    )}

                  {data?.conductMeetingAddress && (
                    <>
                      <Grid
                        item
                        xs={4}
                        md={2}
                        sx={{
                          fontWeight: "600",
                          "@media(max-width: 600px)": {
                            fontSize: "0.8rem",
                          },
                        }}
                      >
                        Conduct Location
                      </Grid>
                      <Grid
                        item
                        xs={8}
                        md={10}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        :
                        <Typography
                          sx={{
                            "@media(max-width: 600px)": {
                              fontSize: "0.8rem ",
                            },
                          }}
                        >
                          {data?.conductMeetingAddress}
                        </Typography>
                      </Grid>
                    </>
                  )}

                  {data?.status === "conducted" && (
                    <>
                      <Grid
                        item
                        xs={4}
                        md={2}
                        sx={{
                          fontWeight: "600",
                          "@media(max-width: 600px)": {
                            fontSize: "0.8rem",
                          },
                        }}
                      >
                        Location Permission
                      </Grid>
                      <Grid
                        item
                        xs={8}
                        md={10}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        :
                        <Typography
                          sx={{
                            "@media(max-width: 600px)": {
                              fontSize: "0.8rem ",
                            },
                            fontWeight: data?.isLocationGranted
                              ? "normal"
                              : "bold",
                          }}
                        >
                          {data?.isLocationGranted ? "Granted" : "Denied"}
                        </Typography>
                      </Grid>
                    </>
                  )}

                  {data?.status === "conducted" && (
                    <>
                      <Grid
                        item
                        xs={4}
                        md={2}
                        sx={{
                          fontWeight: "600",
                          "@media(max-width: 600px)": {
                            fontSize: "0.8rem",
                          },
                        }}
                      >
                        Conducted through
                      </Grid>
                      <Grid
                        item
                        xs={8}
                        md={10}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        :
                        <Typography
                          sx={{
                            "@media(max-width: 600px)": {
                              fontSize: "0.8rem ",
                            },
                          }}
                        >
                          {data?.isMobile ? "Mobile App" : "Web App"}
                        </Typography>
                      </Grid>
                    </>
                  )}

                  <Grid
                    item
                    xs={4}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "0.8rem",
                      },
                    }}
                  >
                    Status
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={6}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    :
                    <Typography
                      sx={{
                        "@media(max-width: 600px)": {
                          fontSize: "0.8rem ",
                        },
                      }}
                    >
                      {meetingStatus[data?.status]}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    {isLastMeeting && auth?._id === meeting?.createdBy?._id && (
                      <Box sx={{ display: "flex" }}>
                        <Button
                          variant="contained"
                          sx={{
                            ml: { xs: 0, md: "auto" },
                            bgcolor: "#BFBFBF",
                            color: "black",
                            fontWeight: "bold",
                            "&:hover": { bgcolor: "#BFBFBF" },
                          }}
                          onClick={rescheduleopen}
                        >
                          Reschedule
                        </Button>
                        {data?.status !== "conducted" &&
                          formatDate(data?.scheduleDate) === todayDate && (
                            <Button
                              sx={{ ml: { xs: "auto", md: 1 } }}
                              variant="contained"
                              color="custom"
                              onClick={() => handleConductOpen(data?._id)}
                              // onClick={() => handleOtpVerifyOpen(data?._id)}
                            >
                              Conduct
                            </Button>
                          )}
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
};

export default MeetingDetails;
