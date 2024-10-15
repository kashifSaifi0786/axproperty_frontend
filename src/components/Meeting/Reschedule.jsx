import React, { useState } from "react";
import { Box, TextField, Typography } from "@mui/material";
import { Formik } from "formik";
import { DateTimePicker } from "@mui/x-date-pickers";
import LoadButton from "../LoadButton";
import { RescheduleSchema } from "../../utils/validation";
import CloseIcon from "@mui/icons-material/Close";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import MapAuto from "../MapAuto";
import Map from "../Map";
import { meetingsApi } from "../../store/services/meetings";
import { meetingDetailsApi } from "../../store/services/meetingDetail";
import { useGetDashboardMeetingQuery } from "../../store/services/meetingDashboard";

const Reschedule = ({ title, handleClose, id }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { refetch: dashMeetRefetch } = useGetDashboardMeetingQuery();
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    scheduleDate: dayjs(Date.now()),
    location: "",
    coordinates: {
      lat: null,
      lng: null,
    },
    remarks: "",
  });

  return (
    <>
      <Typography sx={{ textAlign: "right" }}>
        <CloseIcon onClick={handleClose} sx={{ cursor: "pointer" }} />
      </Typography>
      <Typography
        sx={{ textAlign: "center", fontSize: "20px", fontWeight: 700 }}
      >
        {title}
      </Typography>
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
        <Formik
          initialValues={values}
          validationSchema={RescheduleSchema}
          onSubmit={async (values) => {
            setLoading(true);
            try {
              const { data } = await API_AXIOS.post(
                `${Apis.meetingReschedule}/${id}`,
                values
              );

              dispatch(meetingsApi.util.invalidateTags(["Meetings"]));
              dispatch(
                meetingDetailsApi.util.invalidateTags(["MeetingDetail"])
              );
              dashMeetRefetch();

              navigate("/meetings");
              toast.success(data);
            } catch (err) {
              toast.error(err.response.data);
            }
            setLoading(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            setFieldValue,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              <DateTimePicker
                disablePast
                value={values.scheduleDate}
                onChange={(newValue) => setFieldValue("scheduleDate", newValue)}
                onBlur={handleBlur}
                sx={{ width: "100%" }}
                slotProps={{
                  field: {
                    size: "small",
                  },
                }}
              />
              {errors.scheduleDate && touched.scheduleDate && (
                <Typography
                  style={{ color: "red", textAlign: "left", fontSize: "11px" }}
                >
                  {errors.scheduleDate}
                </Typography>
              )}
              {/* <TextField
                sx={{ marginTop: "2rem" }}
                label="Location"
                size="small"
                name="location"
                value={values.location}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                placeholder="Location"
                variant="outlined"
              />
              {errors.location && touched.location && (
                <Typography
                  style={{ color: "red", textAlign: "left", fontSize: "11px" }}
                >
                  {errors.location}
                </Typography>
              )} */}

              <TextField
                // sx={{ mt: "1rem" }}
                label="Remarks"
                size="small"
                fullWidth
                placeholder="Remarks"
                name="remarks"
                value={values.remarks}
                onChange={handleChange}
                onBlur={handleBlur}
                variant="outlined"
              />
              {errors.remarks && touched.remarks && (
                <Typography
                  style={{ color: "red", textAlign: "left", fontSize: "11px" }}
                >
                  {errors.remarks}
                </Typography>
              )}

              <MapAuto
                setCoordinates={setFieldValue}
                setLocation={setFieldValue}
              />
              <Map coordinates={values.coordinates} height={"200px"} />

              <LoadButton
                loading={loading}
                type="submit"
                color="custom"
                variant="contained"
                // sx={{ mt: 2 }}
              >
                Save
              </LoadButton>
            </form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default Reschedule;
