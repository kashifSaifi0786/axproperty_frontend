import { Box, Button, Grid, TextField } from "@mui/material";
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

  return (
    <Box>
      <Box sx={{ bgcolor: "#FCFAFA", p: "1.8rem" }}>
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

        <Grid container spacing={4}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Client Details
          </Grid>

          <Grid item xs={4}  sx={{ fontWeight: "600" }}>
            Name
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{meeting?.lead?.clientName}</Box>
          </Grid>
          {meeting?.lead?.clientMobile && (
            <>
              <Grid item xs={4} sx={{ fontWeight: "600" }}>
                Mobile Number
              </Grid>
              <Grid
                item
                xs={8}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                : <Box>{meeting?.lead?.clientMobile}</Box>
              </Grid>
            </>
          )}
          {meeting?.lead?.clientEmail && (
            <>
              <Grid item xs={4}  sx={{ fontWeight: "600" }}>
                Email Address
              </Grid>
              <Grid
                item
                xs={8}
              
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                : <Box>{meeting?.lead?.clientEmail}</Box>
              </Grid>
            </>
          )}
          {meeting?.lead?.whatsapp && (
            <>
              <Grid item xs={4} sx={{ fontWeight: "600" }}>
                WhatsApp Link
              </Grid>
              <Grid
                item
                xs={8}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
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

          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Address
          </Grid>
          <Grid
            item
            xs={4}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{meeting?.clientAddress}</Box>
          </Grid>
          <Grid item xs={4}></Grid>
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            City
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{meeting?.clientCity}</Box>
          </Grid>
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Country
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            :<Box>{meeting?.clientCountry}</Box>
          </Grid>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Meeting Information
          </Grid>
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Product Pitch
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            :<Box>{meeting?.productPitch}</Box>
          </Grid>
          <Grid item xs={3} md={4} sx={{ fontWeight: "600" }}>
            Created By
          </Grid>
          <Grid
            item
            xs={9}
            md={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            :<Box>{meeting?.createdBy?.name}</Box>
            <span>({userTypes[meeting?.createdBy?.role]})</span>
          </Grid>
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Date
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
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
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Remarks
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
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
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Status
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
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
          </Grid>
          <Grid item xs={4} sx={{ fontWeight: "600" }}>
            Agents
          </Grid>
          <Grid
            item
            xs={8}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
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
        </Grid>
      </Box>
    </Box>
  );
};

export default MeetingDetails;
