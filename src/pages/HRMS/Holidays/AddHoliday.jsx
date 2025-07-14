import React, { useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import { useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import { DatePicker } from "@mui/x-date-pickers";
import { HolidaySchema } from "../../../utils/validation";
import { useSelector } from "react-redux";
import dayjs from "dayjs";

const AddHoliday = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    values,
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    refetch,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      name: "",
      startDate: "",
      endDate: "",
    },
    validationSchema: HolidaySchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        console.log({ values });

        const { data } = await API_AXIOS.post(Apis.addHolidays, values);
        toast.success(data?.message || "Candidate detail add succesfully");
        resetForm();
        navigate("/HrManagement/holidays");
        if (refetch) refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <Box>
        <CustomBox style={{ border: "1px solid #463812" }}>
          <CommonHeader title={"Candidate Details"} />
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
                format="YYYY-MM-DD"
                onChange={(newValue) =>
                  setFieldValue(
                    "startDate",
                    dayjs(newValue).format("YYYY-MM-DD")
                  )
                }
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
                onChange={(newValue) =>
                  setFieldValue("endDate", dayjs(newValue).format("YYYY-MM-DD"))
                }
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
    </Box>
  );
};

export default AddHoliday;
