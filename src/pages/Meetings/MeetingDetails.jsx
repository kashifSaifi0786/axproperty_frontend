import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatDate } from "../../utils/commonMethods";
import dayjs from "dayjs";
import BasicSelect from "../../components/BasicSelect";
import { DatePicker } from "@mui/x-date-pickers";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { getMeetings } from "../../store/reducers/meeting";
import { WhatsApp } from "@mui/icons-material";
import { meetingStatus, userTypes } from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import Reschedule from "../Reschedule/Reschedule";

const status = [
  { value: "schedule", label: "Meeting Schedule" },
  { value: "conducted", label: "Meeting Conducted" },
];

const MeetingDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openreschedule, setRescheduleopen] = useState(false);
  const { meetings } = useSelector((state) => state.meetings);
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const meeting = useSelector((state) =>
    state.meetings.meetings.find((meet) => meet._id === id)
  );
  const [values, setValues] = useState({
    status: meeting?.status || "",
    remarks: meeting?.remarks || "",
    scheduleDate: dayjs(meeting?.scheduleDate) || dayjs(Date.now()),
  });

  const handleChange = (e) => {
    setValues((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    try {
      const { data } = await API_AXIOS.put(
        `${Apis.updateMeetingById}${meeting?._id}`,
        values
      );

      dispatch(getMeetings());
      navigate("/meetings");
      toast.success(data);
    } catch (error) {
      toast.error(error.response.data);
    }
  };

  const handleCoductedButton = (id) => {
    console.log(id);
  };

  const rescheduleopen = () => {
    setRescheduleopen(true);
  };

  const rescheduleClose = () => {
    setRescheduleopen(false);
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
              fontWeight: 700,
              fontSize: { xs: "1rem", sm: "1.5rem", md: "1.7rem" },
            }}
          >
            Meeting Details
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
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            Name
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            : <Box>{meeting?.lead?.clientName}</Box>
          </Grid>
          {meeting?.lead?.clientMobile && (
            <>
              <Grid
                item
                xs={6}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                  },
                }}
              >
                Mobile Number
              </Grid>
              <Grid
                item
                xs={6}
                md={10}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                  },
                }}
              >
                : <Box>{meeting?.lead?.clientMobile}</Box>
              </Grid>
            </>
          )}
          {meeting?.lead?.clientEmail && (
            <>
              <Grid
                item
                xs={6}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                  },
                }}
              >
                Email Address
              </Grid>
              <Grid
                item
                xs={6}
                md={10}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                  },
                }}
              >
                : <Box>{meeting?.lead?.clientEmail}</Box>
              </Grid>
            </>
          )}
          {meeting?.lead?.whatsapp && (
            <>
              <Grid
                item
                xs={6}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                  },
                }}
              >
                WhatsApp Link
              </Grid>
              <Grid
                item
                xs={6}
                md={10}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "@media(max-width: 600px)": {
                    fontSize: "13px",
                  },
                }}
              >
                :{" "}
                {/* <Link target="_blank" to={meeting?.lead?.whatsapp}>
                  <Box sx={{ color: "#25d366" }}>{meeting?.lead?.whatsapp}</Box>
                </Link> */}
                <Link target="_blank" to={meeting?.lead?.whatsapp}>
                  <WhatsApp sx={{ color: "#25d366", cursor: "pointer" }} />
                </Link>
              </Grid>
            </>
          )}

          <Grid
            item
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            Address
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            : <Box>{meeting?.clientAddress}</Box>
          </Grid>
          {/* <Grid item xs={12}></Grid> */}
          <Grid
            item
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            City
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            : <Box>{meeting?.clientCity}</Box>
          </Grid>
          <Grid
            item
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            Country
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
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
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            Product Pitch
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            :<Box>{meeting?.productPitch}</Box>
          </Grid>
          <Grid
            item
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            Created By
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            :<Box>{meeting?.createdBy?.name}</Box>
            <span>({userTypes[meeting?.createdBy?.role]})</span>
          </Grid>

          {/* <Grid item xs={6} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "13px"
            }
          }}>
            Date
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "13px"
              }
            }}
          >
            :
            {meeting?.createdBy?._id === auth?._id ? (
              <DatePicker
                value={values.scheduleDate}
                disablePast
                onChange={(newValue) =>
                  setValues((state) => ({ ...state, scheduleDate: newValue }))
                }
                // sx={{ width: "100%" }}
                slotProps={{
                  field: {
                    size: "small",
                  },
                }}
              />
            ) : (
              <Box>{formatDate(meeting?.scheduleDate)}</Box>
            )}
          </Grid>
          <Grid item xs={6} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "13px"
            }
          }}>
            Remarks
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "13px"
              }
            }}
          >
            :
            {meeting?.createdBy?._id === auth?._id ? (
              <TextField
                name="remarks"
                value={values.remarks}
                size="small"
                sx={{ minWidth: 260 }}
                onChange={handleChange}
              />
            ) : (
              <Box>{meeting?.remarks}</Box>
            )}
          </Grid>
          <Grid item xs={6} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "13px"
            }
          }}>
            Status
          </Grid> */}
          {/* <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "13px"
              }
            }}
          >
            :
            {meeting?.createdBy?._id === auth?._id ? (
              <>
                <BasicSelect
                  value={values.status}
                  name={"status"}
                  label={"Status"}
                  size="small"
                  handleChange={handleChange}
                  items={status}
                  sx={{ minWidth: 260 }}
                />
                <Button
                  sx={{ ml: "auto" }}
                  onClick={handleSubmit}
                  color="custom"
                  variant="contained"
                >
                  Submit
                </Button>
              </>
            ) : (
              <Box>{meetingStatus[meeting?.status]}</Box>
            )}
          </Grid> */}

          <Grid
            item
            xs={6}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            Agents
          </Grid>
          <Grid
            item
            xs={6}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "13px",
              },
            }}
          >
            :
            {meeting?.agents?.map((agent) => (
              <Box key={agent}>
                {/* <Grid key={agent} item xs={12}> */}
                {users?.find((user) => user._id === agent)?.name}
                {/* </Grid> */}
              </Box>
            ))}
          </Grid>

          {/**************RescheduleOpen*****************/}
          <BasicDialog open={openreschedule} handleClose={rescheduleClose}>
            <Reschedule
              handleClose={rescheduleClose}
              title="Resechedule Meeting"
            />
          </BasicDialog>

          {/********** meeting details new change*/}
          {meeting?.meetings?.map((data, index) => {
            const isLastMeeting = index === meeting?.meetings?.length - 1;
            return (
              <Grid item key={index} xs={12}>
                <Grid container spacing={4}>
                  {meetings.length !== null ? (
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
                    xs={6}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "13px",
                      },
                    }}
                  >
                    Date
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      "@media(max-width: 600px)": {
                        fontSize: "13px",
                      },
                    }}
                  >
                    :<Typography>{formatDate(data?.scheduleDate)}</Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "13px",
                      },
                    }}
                  >
                    remarks
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      "@media(max-width: 600px)": {
                        fontSize: "13px",
                      },
                    }}
                  >
                    :<Typography>{data?.remarks}</Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    md={2}
                    sx={{
                      fontWeight: "600",
                      "@media(max-width: 600px)": {
                        fontSize: "13px",
                      },
                    }}
                  >
                    Status
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    md={10}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      "@media(max-width: 600px)": {
                        fontSize: "13px",
                      },
                    }}
                  >
                    :<Typography>{meetingStatus[data?.status]}</Typography>
                  </Grid>
                  {isLastMeeting && (
                    <Box
                      sx={{
                        marginLeft: "60rem",
                        marginTop: "-2rem",
                        gap: 2,
                        display: "flex",
                        "@media(max-width: 1200px)": {
                          marginLeft: "44rem",
                          "@media(max-width: 900px)": {
                            marginLeft: "3rem",
                            marginTop: "2rem",
                            "@media(max-width: 600px)": {
                              marginLeft: "3rem",
                              marginTop: "2rem",
                            },
                          },
                        },
                      }}
                    >
                      <Button
                        variant="contained"
                        sx={{
                          ml: "auto",
                          bgcolor: "#BFBFBF",
                          color: "black",
                          fontWeight: "bold",
                          "&:hover": { bgcolor: "#BFBFBF" },
                        }}
                        onClick={rescheduleopen}
                      >
                        Reschedule
                      </Button>
                      <Button
                        sx={{ ml: "auto" }}
                        variant="contained"
                        color="custom"
                        onClick={() => handleCoductedButton(data?._id)}
                      >
                        Conducted
                      </Button>
                    </Box>
                  )}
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
