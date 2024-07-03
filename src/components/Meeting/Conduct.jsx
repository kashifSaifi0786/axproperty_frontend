import React, { useEffect, useState } from "react";
import { Box, TextField, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import LoadButton from "../LoadButton";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { getAddressFromCoordinates } from "../../utils/commonMethods";
import { meetingsApi } from "../../store/services/meetings";
import { meetingDetailsApi } from "../../store/services/meetingDetail";
import { useGetDashboardMeetingQuery } from "../../store/services/meetingDashboard";

const Conduct = ({ id, followUpId, token, handleClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { refetch: dashMeetRefetch } = useGetDashboardMeetingQuery();
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);
  const [conductCoordinates, setconductCoordinates] = useState({});
  const [err, setErr] = useState("");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          console.log("Position", pos.coords.latitude);
          setconductCoordinates({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (err) => {
          console.log("err", err);
        }
      );
    } else {
      console.log("Access not support");
    }
  }, []);
  console.log(conductCoordinates);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!remarks) {
      setErr("Remarks is required");
      return;
    }

    let values = { followUpId, remarks, token };

    if (conductCoordinates?.lat) {
      values.conductCoordinates = conductCoordinates;
      values.isLocationGranted = true;

      const conductMeetingAddress = await getAddressFromCoordinates(
        conductCoordinates,
        process.env.REACT_APP_MAP_KEY
      );
      values.conductMeetingAddress = conductMeetingAddress;
    }

    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.meetingConduct}/${id}`,
        values
      );

      dispatch(meetingsApi.util.invalidateTags(["Meetings"]));
      dispatch(meetingDetailsApi.util.invalidateTags(["MeetingDetail"]));
      dashMeetRefetch();

      navigate("/meetings");
      toast.success(data);
    } catch (err) {
      toast.error(err.response.data);
    }
    setLoading(false);
  };

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          sx={{ textAlign: "center", fontSize: "20px", fontWeight: 700 }}
        >
          Conduct Meeting
        </Typography>
        <Typography>
          <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
        </Typography>
      </Box>
      <Box
        sx={{
          padding: "16px 0px",
          textAlign: "center",
          width: "22rem",
          margin: "auto",
          borderRadius: "6px",
          "@media(max-width: 600px)": {
            width: "inherit",
          },
        }}
      >
        <TextField
          sx={{ marginTop: "2rem", mb: 1 }}
          label="Remarks"
          size="small"
          fullWidth
          placeholder="Remarks"
          name="remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          variant="outlined"
        />
        {err && (
          <Typography
            style={{ color: "red", textAlign: "left", fontSize: "11px" }}
          >
            {err}
          </Typography>
        )}
        <Typography
          style={{ color: "gray", textAlign: "left", fontSize: "11px", mt: 2 }}
        >
          {conductCoordinates?.lat
            ? "Note: Your live location is detected."
            : "Note: Your live location is not detected. Please give the location permission. If you have given the location access then please wait or refresh page"}
        </Typography>

        <LoadButton
          loading={loading}
          onClick={handleSubmit}
          color="custom"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Save
        </LoadButton>
      </Box>
    </>
  );
};

export default Conduct;
