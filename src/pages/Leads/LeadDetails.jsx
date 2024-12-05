import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Lead/Header";
import { useDispatch, useSelector } from "react-redux";
import BasicSelect from "../../components/BasicSelect";
import {
  leadTypeObj,
  status,
  statusObj,
  userTypes,
} from "../../utils/menuItems";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { WhatsApp } from "@mui/icons-material";
import { getAdvanceSearch } from "../../store/reducers/queryData";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { useGetLeadDetailsByIdQuery } from "../../store/services/leadDetail";
import { leadsApi } from "../../store/services/leads";
import DetailsItem from "../../components/Lead/DetailsItem";
import AddNotes from "../../components/Lead/AddNotes";
dayjs.extend(duration);

const LeadDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openNote, setOpenNote] = useState(false);
  const { auth } = useSelector((state) => state.auth);
  const { data: lead, refetch } = useGetLeadDetailsByIdQuery(id);

  const [values, setValues] = useState({
    status: lead?.status || "",
    statusInfo: lead?.statusInfo || "",
    comments: lead?.comments || "",
  });

  useEffect(() => {
    setValues({
      status: lead?.status,
      statusInfo: lead?.statusInfo,
      comments: lead?.comments,
    });
  }, [lead]);
  const handleChange = (e) => {
    setValues((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.statusUpdateById}${lead._id}`,
        values
      );

      refetch();
      dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success("Lead updated successfully");
      navigate("/leads");
    } catch (err) {
      console.log(err?.response?.data || err);
    }
  };

  return (
    <Box>
      <Header />
      <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ fontWeight: 700, fontSize: { xs: "1rem", md: "1.7rem" } }}>
            Lead Information
          </Box>
          {auth?._id === lead?.assign?._id && (
            <Link to={`/meetings/addMeeting?type=lead&id=${lead?._id}`}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#BFBFBF",
                  color: "black",
                  fontWeight: "600",
                  "&:hover": { bgcolor: "#BFBFBF" },
                }}
              >
                Convert to Meeting
              </Button>
            </Link>
          )}
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 300, fontSize: "1.3rem" }}>
            Client Details
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px",
              },
            }}
          >
            Project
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
              },
            }}
          >
            : <Box>{lead?.name}</Box>
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px",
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
                fontSize: "12px",
              },
            }}
          >
            : <Box>{lead?.clientName}</Box>
          </Grid>
          {lead?.clientMobile && (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px",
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
                    fontSize: "12px",
                  },
                }}
              >
                :{" "}
                <Link to={`tel:+${lead?.clientMobile}`}>
                  {lead?.clientMobile}
                </Link>
              </Grid>
            </>
          )}
          {lead?.clientEmail && (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px",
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
                    fontSize: "12px",
                  },
                }}
              >
                :{" "}
                <Link to={`mailto:${lead?.clientEmail}`}>
                  {lead?.clientEmail}{" "}
                </Link>
              </Grid>
            </>
          )}
          {lead?.whatsapp && (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px",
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
                    fontSize: "12px",
                  },
                }}
              >
                :{" "}
                {/* <Link target="_blank" to={lead?.whatsapp}>
                  <Box sx={{ color: "#25d366" }}>{lead?.whatsapp}</Box>
                </Link> */}
                <Link target="_blank" to={lead?.whatsapp}>
                  <WhatsApp
                    sx={{
                      color: "#25d366",
                      cursor: "pointer",
                      "@media(max-width: 600px)": {
                        fontSize: "23px",
                      },
                    }}
                  />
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
                fontSize: "12px",
              },
            }}
          >
            Type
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
              },
            }}
          >
            : <Box>{leadTypeObj[lead?.type]}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px",
              },
            }}
          >
            Status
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
              },
            }}
          >
            :
            {auth?.role === "sup_admin" || lead?.assign?._id === auth?._id ? (
              <BasicSelect
                name={"status"}
                value={values.status}
                handleChange={handleChange}
                items={status}
                size={"small"}
                sx={{ minWidth: "250px" }}
              />
            ) : (
              <Box>{statusObj[lead?.status]}</Box>
            )}
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px",
              },
            }}
          >
            Comments
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              // alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "12px",
              },
            }}
          >
            :
            {auth?.role === "sup_admin" || lead?.assign?._id === auth?._id ? (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <TextField
                  name="comments"
                  value={values.comments}
                  size="small"
                  sx={{ minWidth: "250px" }}
                  onChange={handleChange}
                  multiline
                  rows={4}
                />
                <Button
                  variant="contained"
                  color="custom"
                  onClick={handleSubmit}
                >
                  Submit
                </Button>
              </Box>
            ) : (
              <Box>{lead?.comments}</Box>
            )}
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px",
              },
            }}
          >
            Assigned To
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
              },
            }}
          >
            : <Box>{lead?.assign?.name}</Box>
          </Grid>
          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "12px",
              },
            }}
          >
            Role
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
              },
            }}
          >
            : <Box>{userTypes[lead?.assign?.role]}</Box>
          </Grid>

          {/* Notes */}

          <Grid
            item
            xs={12}
            sx={{
              fontWeight: 300,
              fontSize: "1.3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box>Notes</Box>
            <Button
              variant="contained"
              color="custom"
              onClick={() => {
                setOpenNote(true);
              }}
            >
              Add Note
            </Button>
          </Grid>

          {lead?.notes?.map((note) => (
            <Grid item xs={12} key={note.createdAt}>
              <Box
                sx={{
                  border: "1px solid black",
                  borderRadius: 2,
                  py: 1,
                  px: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography>{note.createdByName}</Typography>
                  <Typography>
                    {formatDate(note.createdAt)} {formatTime(note.createdAt)}
                  </Typography>
                </Box>
                <Typography fontSize={12} mt={1}>
                  {note.note}
                </Typography>
              </Box>
            </Grid>
          ))}

          {/* <>
              <DetailsItem title={"Note"} value={note.note} />
              <DetailsItem
                title={"Note Date"}
                value={formatDate(note.createdAt)}
              />
              <DetailsItem title={"Note By"} value={note.createdByName} />
            </> */}

          <AddNotes
            isOpen={openNote}
            handleClose={() => setOpenNote(false)}
            id={id}
            refetch={refetch}
          />

          {/* Call logs */}

          {lead?.callLogs?.length > 0 && (
            <Grid item xs={12} sx={{ fontWeight: 300, fontSize: "1.3rem" }}>
              Call Logs
            </Grid>
          )}

          {lead?.callLogs?.map((log) => (
            <>
              <Grid
                item
                xs={4}
                md={2}
                sx={{
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
                    fontSize: "12px",
                  },
                }}
              >
                Call Log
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
                  },
                }}
              >
                :{" "}
                <Box>
                  {`${dayjs
                    .duration(log.duration, "seconds")
                    .format("HH:mm:ss")}, ${formatDate(
                    log.callTime
                  )}, ${formatTime(log.callTime)}`}
                </Box>
              </Grid>
            </>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default LeadDetails;
