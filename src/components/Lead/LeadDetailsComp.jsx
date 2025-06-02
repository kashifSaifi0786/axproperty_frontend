import {
  Box,
  Button,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "./Header";
import { useDispatch, useSelector } from "react-redux";
import BasicSelect from "../BasicSelect";
import {
  isAdmin,
  leadTypeObj,
  status,
  statusObj,
  userTypes,
} from "../../utils/menuItems";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { Delete, Edit, WhatsApp } from "@mui/icons-material";
import { getAdvanceSearch } from "../../store/reducers/queryData";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { useGetLeadDetailsByIdQuery } from "../../store/services/leadDetail";
import { leadsApi } from "../../store/services/leads";
import DetailsItem from "./DetailsItem";
import AddNotes from "./AddNotes";
import ConfirmDialog from "../ConfirmDialog";
import { DateTimePicker } from "@mui/x-date-pickers";
import BasicDialog from "../BasicDialog";
dayjs.extend(duration);

const LeadDetailsComp = ({ id = "" }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openNote, setOpenNote] = useState(false);
  const { auth } = useSelector((state) => state.auth);
  const { data: lead = {}, refetch } = useGetLeadDetailsByIdQuery(id);
  const { additionalQuestions = "{}" } = lead;
  const parsedAdditional = JSON.parse(additionalQuestions);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [noteIdToDelete, setNoteIdToDelete] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [editNote, setEditNote] = useState(false);
  //condition for changes access
  const isAccess =
    auth?.role === "sup_admin" ||
    auth?.role === "sub_admin" ||
    lead?.assign?._id === auth?._id;

  const [values, setValues] = useState({
    status: lead?.status || "",
    statusInfo: lead?.statusInfo || "",
    comments: lead?.comments || "",
    followUpTime: dayjs(dayjs().add(10, "m")),
  });

  useEffect(() => {
    setValues({
      status: lead?.status,
      statusInfo: lead?.statusInfo,
      comments: lead?.comments,
      followUpTime: dayjs(dayjs().add(10, "m")),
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

  const handleOpenDelete = (noteId) => {
    setNoteIdToDelete(noteId);
    setOpenDelete(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDelete = async () => {
    const leadId = lead?._id;
    setLoading(true);
    try {
      const { data } = await API_AXIOS.delete(
        `${Apis.deleteNote}/${leadId}/${noteIdToDelete}`
      );
      refetch();
      toast.success(data?.message);
      setOpenDelete(false);
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
    setLoading(false);
  };

  const handleOpenEdit = (noteData) => {
    setSelectedNote(noteData);
    setEditNote(true);
    setOpenNote(true);
  };


  const [followupMessage, setFollowUpMessage] = useState("")
  const [isfollowupOpen, setisfollowupOpen] = useState(false)
  const handleFollowUpClose = () => {
    setisfollowupOpen(false)
    setFollowUpMessage("")
  }

  const submitFollowUpMessage = async () => {
    setLoading(true);
      try {
        const { data } = await API_AXIOS.post(Apis.leadFollowUpNotification, {
          leadId: id,
          message: followupMessage,
        });
        toast.success(data?.message);
        handleFollowUpClose();
      } catch (err) {
        toast.error(err?.response?.data?.message || err);
      }
      setLoading(false);
    };


  return (
    <Box>
            <BasicDialog
              open={isfollowupOpen}
              handleClose={() => handleFollowUpClose()}
              title={"Send follow up notification"}
              loading={loading}
            >
              <Box>
                <Typography>Message</Typography>
                <TextField
                  name="followupMessage"
                  value={followupMessage}
                  size="small"
                  sx={{ minWidth: "250px" }}
                  onChange={(e) => setFollowUpMessage(e.target.value)}
                  multiline
                  rows={3}
                />
              </Box>
              <Box mt={2}>
                <Button
                  variant="contained"
                  color="custom"
                  onClick={submitFollowUpMessage}
                >
                  Submit
                </Button>
              </Box>
            </BasicDialog>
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

          {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
              <Typography
                variant="contained"
                sx={{
                  bgcolor: "#BFBFBF",
                  color: "black",
                  fontWeight: "600",
                  padding: "10px 20px",
                  "&:hover": { bgcolor: "#BFBFBF" },
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
                onClick={() => setisfollowupOpen(true)}
              >
                Send Follow Up Notification
              </Typography>
          )}
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 300, fontSize: "1.3rem" }}>
            Client Details
          </Grid>
          <DetailsItem title="Project" value={lead?.name} />
          <DetailsItem title="Client Name" value={lead?.clientName} />

          {lead?.clientMobile && (
            <>
              <DetailsItem
                title="Mobile Number"
                value={
                  <Link to={`tel:+${lead?.clientMobile}`}>
                    {lead?.clientMobile}
                  </Link>
                }
              />
            </>
          )}
          {lead?.clientEmail && (
            <DetailsItem
              title="Email Address"
              value={
                <Link to={`mailto:${lead?.clientEmail}`}>
                  {lead?.clientEmail}{" "}
                </Link>
              }
            />
          )}
          {lead?.whatsapp && (
            <DetailsItem
              title="WhatsApp Link"
              value={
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
              }
            />
          )}

          <DetailsItem title="Type" value={leadTypeObj[lead?.type]} />
          {Object.keys(parsedAdditional)?.length > 0 && (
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
              Additional Meta Questions
            </Grid>
          )}

          {Object.keys(parsedAdditional)?.map((key) => {
            // Transform the key
            const transformedKey = key
              .replace(/_/g, " ") // Replace underscores with spaces
              .replace(/^\w/, (char) => char.toUpperCase()); // Capitalize the first letter of the first word

            return (
              <DetailsItem
                key={key}
                title={transformedKey}
                value={parsedAdditional[key]}
              />
            );
          })}
          <DetailsItem
            title="Status"
            value={
              isAccess ? (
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
              )
            }
          />

          {values.status === "followUp_required" && (
            <DetailsItem
              title="Follow Up Time"
              value={
                isAccess ? (
                  <DateTimePicker
                    name={"followUpTime"}
                    value={values.followUpTime}
                    handleChange={handleChange}
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                    sx={{ minWidth: "250px" }}
                    minDateTime={dayjs(new Date())}
                  />
                ) : null
              }
            />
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
            {isAccess ? (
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
                  disabled="true"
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

          <DetailsItem title="Assigned To" value={lead?.assign?.name} />
          <DetailsItem title="Role" value={userTypes[lead?.assign?.role]} />

          {/* Notes */}

          {isAccess ? (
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
          ) : null}

          {lead?.notes
            ?.filter(
              (note) =>
                isAdmin.includes(auth?.role) || note.createdBy === auth?._id
            )
            ?.map((note) => (
              <Grid
                item
                xs={12}
                key={note.createdAt}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                {/* Note Box with 75% width */}
                <Box
                  sx={{
                    border: "1px solid black",
                    borderRadius: 2,
                    py: 1,
                    px: 2,
                    mr: 1,
                    width: "80%", // Set the width to 75%
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography>{note.createdByName}</Typography>
                      <Typography>
                        {formatDate(note.createdAt)}{" "}
                        {formatTime(note.createdAt)}
                      </Typography>
                    </Box>
                    <Typography fontSize={12} mt={1}>
                      {note.note}
                    </Typography>
                  </Box>
                </Box>

                {/* Icon buttons with rounded border and gap between them */}
                {(auth.role === "sup_admin" || auth.role === "sub_admin") && (
                  <Box sx={{ display: "flex", gap: "10px" }}>
                    <IconButton
                      sx={{
                        width: "35px",
                        height: "35px",
                        border: "1px solid black",
                      }} // Rounded icon button
                      onClick={() => handleOpenEdit(note)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      sx={{
                        width: "35px",
                        height: "35px",
                        border: "1px solid black",
                      }} // Rounded icon button
                      onClick={() => handleOpenDelete(note?._id)}
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                )}
              </Grid>
            ))}

          <AddNotes
            isOpen={openNote}
            handleClose={() => {
              setOpenNote(false);
              setEditNote(false);
            }}
            id={id}
            refetch={refetch}
            selectedNote={selectedNote}
            editNote={editNote}
          />

          {/* Call logs */}

          {lead?.callLogs?.length > 0 && (
            <Grid item xs={12} sx={{ fontWeight: 300, fontSize: "1.3rem" }}>
              Call Logs
            </Grid>
          )}

          {lead?.callLogs?.map((log) => (
            <>
              <DetailsItem
                title="Call Log"
                value={
                  <Box>
                    {`${dayjs
                      .duration(log.duration, "seconds")
                      .format("HH:mm:ss")}, ${formatDate(
                      log.callTime
                    )}, ${formatTime(log.callTime)}`}
                  </Box>
                }
              />
            </>
          ))}
        </Grid>
      </Box>
      <ConfirmDialog
        open={openDelete}
        title={`Are you sure, you want to delete`}
        actionButtonLabel={"Delete"}
        handleConfirm={handleDelete}
        loading={loading}
        handleClose={() => {
          handleClose();
          setOpenDelete(false);
        }}
      />
    </Box>
  );
};

export default LeadDetailsComp;
