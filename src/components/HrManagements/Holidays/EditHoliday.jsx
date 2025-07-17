import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import LoadButton from "../../LoadButton";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs"; // Required to format ISO string
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { HolidaySchema } from "../../../utils/validation";
import CustomTextInput from "../CustomInput";

const EditHoliday = ({ handleClose, buttonColor, id, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [initialData, setInitialData] = useState(null);

  const getHoliday = async () => {
    try {
      const {
        data: { data },
      } = await API_AXIOS.get(`${Apis.getHolidays}/${id}`);

      setInitialData({
        name: data?.name || "",
        startDate: dayjs(data?.startDate),
        endDate: dayjs(data?.endDate),
      });
    } catch (error) {
      toast.error("Failed to fetch holiday data");
    }
  };

  useEffect(() => {
    if (id) getHoliday();
  }, [id]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: initialData || {
      name: "",
      startDate: null,
      endDate: null,
    },
    validationSchema: HolidaySchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const payload = {
          name: values.name,
          startDate: dayjs(values.startDate).format("YYYY-MM-DD"),
          endDate: dayjs(values.endDate).format("YYYY-MM-DD"),
        };

        const { data } = await API_AXIOS.put(
          `${Apis.getHolidays}/${id}`,
          payload
        );

        toast.success(data?.message || "Holiday updated successfully");
        resetForm();
        handleClose();

        if (refetch) refetch();
        // dispatch({
        //   type: "hrmsApi/util/invalidateTags",
        //   payload: ["Interviews"],
        // });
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
          Update Holiday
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

      <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
        <Grid item xs={12} sm={6} md={6}>
          <CustomTextInput
            label="Holiday Name"
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
          />
          {errors.name && touched.name ? (
            <Box sx={{ color: "red" }}>{errors.name}</Box>
          ) : null}
        </Grid>
      </Grid>
      <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
        <Grid item xs={12} sm={6} md={6}>
          <Typography
            sx={{
              fontSize: 16,
              mb: 0,
              fontWeight: 600,
              color: "#000000",
            }}
          >
            Start Date
          </Typography>
          <DatePicker
            value={values.startDate}
            format="DD/MM/YYYY"
            onChange={(newValue) => setFieldValue("startDate", newValue)}
            sx={{ width: "100%" }}
            slotProps={{
              field: {
                size: "small",
                marginTop: 0,
              },
            }}
          />
          {errors.startDate && touched.startDate ? (
            <Box sx={{ color: "red" }}>{errors.startDate}</Box>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Typography
            sx={{
              fontSize: 16,
              mb: 0,
              fontWeight: 600,
              color: "#000000",
            }}
          >
            End Date
          </Typography>
          <DatePicker
            value={values.endDate}
            format="DD/MM/YYYY"
            onChange={(newValue) => setFieldValue("endDate", newValue)}
            sx={{ width: "100%" }}
            slotProps={{
              field: {
                size: "small",
                marginTop: 0,
              },
            }}
          />
          {errors.endDate && touched.endDate ? (
            <Box sx={{ color: "red" }}>{errors.endDate}</Box>
          ) : null}
        </Grid>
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

export default EditHoliday;
