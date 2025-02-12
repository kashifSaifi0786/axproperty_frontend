import { Box, Grid, IconButton, Typography } from "@mui/material";
import React from "react";
import { useGetMeetingHistoryQuery } from "../../store/services/leads";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { Link, useNavigate } from "react-router-dom";
import { Map } from "@mui/icons-material";
import { meetingStatus } from "../../utils/menuItems";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Apis from "../../utils/apis";

const MeetingInfo = ({ id = "" }) => {
  const { data = {}, refetch } = useGetMeetingHistoryQuery(id);
  const meetings = data?.data || []; // Ensure meetings is an array
  const navigate = useNavigate();
  const handleClick = (item) => {
    navigate(`/meetings/${item?._id}`);
  };

  return (
    <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
      <Grid container spacing={2}>
        <Grid
          item
          xs={12}
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            my: 2,
          }}
        >
          Meeting Information
        </Grid>
        <Grid container spacing={2} sx={{ p: { xs: "1rem", md: "1rem" } }}>
          {meetings?.length > 0 ? (
            meetings?.map((item, index) => {
              const meeting = item?.latestMeeting;
              if (!meeting) return null;

              return (
                <Grid item key={index} xs={12}>
                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={12}
                      sx={{
                        fontWeight: 600,
                        fontSize: "1.3rem",
                        my: 1,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Typography sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
                        Meeting {index + 1}
                      </Typography>

                      <Link to={`/meetings/${item?._id}`}>
                        <OpenInNewIcon
                          fontSize="xs"
                          sx={{
                            position: "relative",
                            top: -5,
                            fontWeight: 600,
                          }}
                          // onClick={() => handleClick(item)}
                        />
                      </Link>
                    </Grid>

                    <Grid item xs={4} md={2} sx={{ fontWeight: "600" }}>
                      Date
                    </Grid>
                    <Grid
                      item
                      xs={8}
                      md={10}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      :{" "}
                      <Typography>{`${formatDate(
                        meeting?.scheduleDate
                      )}, ${formatTime(meeting?.scheduleDate)}`}</Typography>
                    </Grid>

                    {meeting?.coordinates?.lat && meeting?.coordinates?.lng && (
                      <>
                        <Grid item xs={4} md={2} sx={{ fontWeight: "600" }}>
                          Schedule Location View
                        </Grid>
                        <Grid
                          item
                          xs={8}
                          md={10}
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          :{" "}
                          <Link
                            target="_blank"
                            to={`https://www.google.com/maps?q=${meeting?.coordinates?.lat},${meeting?.coordinates?.lng}`}
                          >
                            <Map />
                          </Link>
                        </Grid>
                      </>
                    )}

                    {/* Schedule Location */}
                    <Grid item xs={4} md={2} sx={{ fontWeight: "600" }}>
                      Schedule Location
                    </Grid>
                    <Grid
                      item
                      xs={8}
                      md={10}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      : <Typography>{meeting?.location || "N/A"}</Typography>
                    </Grid>

                    <Grid item xs={4} md={2} sx={{ fontWeight: "600" }}>
                      Remarks
                    </Grid>
                    <Grid
                      item
                      xs={8}
                      md={10}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      : <Typography>{meeting?.remarks || "N/A"}</Typography>
                    </Grid>

                    {meeting?.conductCoordinates?.lat &&
                      meeting?.conductCoordinates?.lng && (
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
                              to={`https://www.google.com/maps?q=${meeting?.conductCoordinates?.lat},${meeting?.conductCoordinates?.lng}`}
                            >
                              <Map />
                            </Link>
                          </Grid>
                        </>
                      )}

                    {meeting?.conductMeetingAddress && (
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
                            {meeting?.conductMeetingAddress}
                          </Typography>
                        </Grid>
                      </>
                    )}
                    {meeting?.status === "conducted" && (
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
                              fontWeight: meeting?.isLocationGranted
                                ? "normal"
                                : "bold",
                            }}
                          >
                            {meeting?.isLocationGranted ? "Granted" : "Denied"}
                          </Typography>
                        </Grid>
                      </>
                    )}

                    {meeting?.status === "conducted" && (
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
                            {meeting?.isMobile ? "Mobile App" : "Web App"}
                          </Typography>
                        </Grid>
                      </>
                    )}

                    <Grid item xs={4} md={2} sx={{ fontWeight: "600" }}>
                      Status
                    </Grid>
                    <Grid
                      item
                      xs={8}
                      md={10}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      :{" "}
                      <Typography>
                        {meetingStatus[meeting?.status] || meeting?.status}
                      </Typography>
                    </Grid>
                  </Grid>
                </Grid>
              );
            })
          ) : (
            <Box textAlign="center" width="100%" py={2}>
              <Typography>No meeting information available</Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default MeetingInfo;
