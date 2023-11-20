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

const status = [
  { value: "schedule", label: "Meeting Schedule" },
  { value: "conducted", label: "Meeting Conducted" },
];

const MeetingDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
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


  const handleCoductedButton = () => {
    console.log("hi")

  }

  return (
    <Box>
      <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "0rem", md: "1.8rem" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ fontWeight: 700, fontSize: "1.7rem" }}>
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

        <Grid container spacing={4} >
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Client Details
          </Grid>

          <Grid item xs={4} md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px"
              }
            }}>
            Name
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
                fontSize: "12px"
              }
            }}
          >
            : <Box>{meeting?.lead?.clientName}</Box>
          </Grid>
          {meeting?.lead?.clientMobile && (
            <>
              <Grid item xs={4} md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px"
                  }
                }}>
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
                    fontSize: "12px",

                  }

                }}
              >
                : <Box>{meeting?.lead?.clientMobile}</Box>
              </Grid>
            </>
          )}
          {meeting?.lead?.clientEmail && (
            <>
              <Grid item xs={4} md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px"
                  }
                }}>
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
                    fontSize: "12px"
                  }
                }}
              >
                : <Box>{meeting?.lead?.clientEmail}</Box>
              </Grid>
            </>
          )}
          {meeting?.lead?.whatsapp && (
            <>
              <Grid item xs={4} md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px"
                  }
                }}>
                WhatsApp Link
              </Grid>
              <Grid
                item
                xs={8}
                md={10}
                sx={{
                  display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                    fontSize: "12px"
                  }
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

          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Address
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
              }
            }}
          >
            : <Box>{meeting?.clientAddress}</Box>
          </Grid>
          {/* <Grid item xs={12}></Grid> */}
          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            City
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
              }
            }}
          >
            : <Box>{meeting?.clientCity}</Box>
          </Grid>
          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Country
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
              }
            }}
          >
            :<Box>{meeting?.clientCountry}</Box>
          </Grid>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Meeting Information
          </Grid>
          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Product Pitch
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
              }
            }}
          >
            :<Box>{meeting?.productPitch}</Box>
          </Grid>
          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Created By
          </Grid>
          <Grid
            item
            xs={8}
            md={10}

            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
              }
            }}
          >
            :<Box>{meeting?.createdBy?.name}</Box>
            <span>({userTypes[meeting?.createdBy?.role]})</span>
          </Grid>

          {/* <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Date
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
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
          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Remarks
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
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
          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Status
          </Grid> */}
          {/* <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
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

          <Grid item xs={4} md={2} sx={{
            fontWeight: "600", "@media(max-width: 600px)": {
              fontSize: "12px"
            }
          }}>
            Agents
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                fontSize: "12px"
              }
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

          {/********** meeting details new change*/}
          {meeting?.length !== 0 && meetings !== null ? meetings.map((data, index) => {
            const isLastMeeting = index === meetings.length - 1
            return (
              <Grid item key={index} xs={12} >
                <Grid container spacing={4} >
                  {meetings.length !== null ?
                    <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
                      meeting{index + 1}
                    </Grid> : null}

                  <Grid
                    item
                    xs={4}
                    md={2}
                    sx={{
                      fontWeight: "600", "@media(max-width: 600px)": {
                        fontSize: "12px"
                      }
                    }}>
                    Date
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                        fontSize: "12px"
                      }
                    }}
                  >

                    :<Typography>{formatDate(data?.scheduleDate)}</Typography>
                  </Grid>
                  <Grid item xs={4} md={2} sx={{
                    fontWeight: "600", "@media(max-width: 600px)": {
                      fontSize: "12px"
                    }
                  }}>
                    remarks
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                        fontSize: "12px"
                      }
                    }}
                  >

                    :<Typography>{data?.remarks}</Typography>
                  </Grid>
                  <Grid
                    item
                    xs={4} md={2}
                    sx={{
                      fontWeight: "600", "@media(max-width: 600px)": {
                        fontSize: "12px"
                      }
                    }}>
                    Status
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    md={10}
                    sx={{
                      display: "flex", alignItems: "center", gap: 2, "@media(max-width: 600px)": {
                        fontSize: "12px"
                      }
                    }}
                  >

                    :<Typography>{meetingStatus[data?.status]}</Typography>
                  </Grid>
                  {isLastMeeting && (
                    <Box
                      sx={{
                        marginLeft: "66rem",
                        marginTop: "-2rem",
                        '@media(max-width: 900px)': {
                          marginLeft: "35rem",
                          '@media(max-width: 600px)': {
                            marginLeft: "3rem",
                            marginTop: "2rem"
                          }
                        }
                      }}
                    >
                      <Button
                        sx={{ ml: "auto" }}
                        variant="contained"
                        color="custom"
                        onClick={handleCoductedButton}>
                        Conducted
                      </Button>
                    </Box>
                  )}
                </Grid>

              </Grid>


            )
          }) : null}

        </Grid>
      </Box>
    </Box>
  );
};

export default MeetingDetails;
