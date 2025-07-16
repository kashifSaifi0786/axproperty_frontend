import React, { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import { useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import { ShiftSchema } from "../../../utils/validation";

const AddShift = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const shiftData = state?.shift;

  const [loading, setLoading] = useState(false);

  const {
    values,
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      name: "",
      startTime: "",
      endTime: "",
    },
    validationSchema: ShiftSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        if (id) {
          const { data } = await API_AXIOS.put(
            `${Apis.updateShift}/${id}`,
            values
          );
          toast.success(data?.message || "Shift updated successfully");
        } else {
          const { data } = await API_AXIOS.post(Apis.addShift, values);
          toast.success(data?.message || "Shift created successfully");
          resetForm();
        }

        navigate("/HrManagement/shift");
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  // Prefill form when editing
  useEffect(() => {
    if (shiftData) {
      setFieldValue("name", shiftData?.name || "");
      setFieldValue("startTime", shiftData?.startTime || "");
      setFieldValue("endTime", shiftData?.endTime || "");
    }
  }, [shiftData, setFieldValue]);

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <CustomBox style={{ border: "1px solid #463812" }}>
        <CommonHeader title={id ? "Update Shift" : "Add Shift"} />
        <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label="Shift Name"
              name="name"
              placeholder="Shift Name"
              value={values?.name}
              onChange={handleChange}
            />
            {errors?.name && touched?.name && (
              <Box sx={{ color: "red" }}>{errors?.name}</Box>
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={6} />

          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label="Start Time"
              name="startTime"
              placeholder="Start Time"
              value={values?.startTime}
              type="time"
              onChange={handleChange}
            />
            {errors?.startTime && touched?.startTime && (
              <Box sx={{ color: "red" }}>{errors?.startTime}</Box>
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label="End Time"
              name="endTime"
              placeholder="End Time"
              value={values?.endTime}
              type="time"
              onChange={handleChange}
            />
            {errors?.endTime && touched?.endTime && (
              <Box sx={{ color: "red" }}>{errors?.endTime}</Box>
            )}
          </Grid>
        </Grid>

        <CustomBottom
          style={{
            marginTop: "2rem",
            marginBottom: "2rem",
            width: "20%",
            "@media(max-width: 600px)": {
              width: "100%",
            },
          }}
          loading={loading}
          onClick={handleSubmit}
        >
          Submit
        </CustomBottom>
      </CustomBox>
    </Box>
  );
};

export default AddShift;
