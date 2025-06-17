import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { useFormik } from "formik";
import LoadButton from "../../LoadButton";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs"; // Required to format ISO string
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { RescheduleInterviewSchema } from "../../../utils/validation";

const RescheduleInterview = ({ handleClose, buttonColor, id, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      remarks: "",
      time: null,
    },
    validationSchema: RescheduleInterviewSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const { data } = await API_AXIOS.post(Apis.hrmsRescheduleInterview, {
          candidateId: id,
          stage: "reschedule",
          time: dayjs(values?.time).toISOString(),
          remarks: values?.remarks,
        });

        toast.success(data?.message || "Interview rescheduled successfully");
        resetForm();
        handleClose();

        if (refetch) refetch();
        dispatch({
          type: "hrmsApi/util/invalidateTags",
          payload: ["Interviews"],
        });
      } catch (error) {
        console.error("Reschedule error:", error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const { values, handleChange, handleSubmit, setFieldValue, errors, touched } =
    formik;

  return (
    <Box
      sx={{
        pt: 1,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: { md: 400 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: 20, mb: 1, fontWeight: 600, color: "#000" }}
        >
          Reschedule Time
        </Typography>
        <Button
          onClick={handleClose}
          color="error"
          variant="contained"
          size="small"
        >
          Close
        </Button>
      </Box>

      <Grid item xs={12}>
        <Typography sx={{ fontSize: 16, mb: 1, fontWeight: 600 }}>
          Enter Date & Time
        </Typography>
        <DateTimePicker
          value={values?.time}
          disablePast
          format="DD/MM/YYYY HH:mm A"
          onChange={(newValue) => setFieldValue("time", newValue)}
          sx={{ width: "100%" }}
          slotProps={{
            field: { size: "small" },
          }}
        />
        {errors?.time && touched?.time ? (
          <Box sx={{ color: "red" }}>{errors?.time}</Box>
        ) : null}
      </Grid>

      <Grid item xs={12}>
        <Typography sx={{ fontSize: 16, mb: 1, fontWeight: 600 }}>
          Remarks
        </Typography>
        <TextField
          name="remarks"
          placeholder="Enter remarks"
          value={values?.remarks}
          onChange={handleChange}
          fullWidth
          multiline
          minRows={3}
        />
        {errors?.remarks && touched?.remarks ? (
          <Box sx={{ color: "red" }}>{errors?.remarks}</Box>
        ) : null}
      </Grid>

      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <LoadButton
          loading={loading}
          onClick={handleSubmit}
          color={buttonColor || "custom"}
          variant="contained"
          size="small"
        >
          Submit
        </LoadButton>
      </Box>
    </Box>
  );
};

export default RescheduleInterview;
