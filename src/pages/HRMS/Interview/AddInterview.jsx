import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import { useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import { PhoneInput } from "react-international-phone";
import { designation, qualification } from "../../../utils/menuItems";
import { DateTimePicker } from "@mui/x-date-pickers";
import FileUpload from "../../../components/FileUpload";
import { InterviewSchema } from "../../../utils/validation";

const HrAddInterview = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const [referredOption, setReferredOption] = useState([]);

  const {
    values,
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    refetch,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      name: "",
      lastName: "",
      email: "",
      mobile: "",
      date: "",
      referredBy: "",
      qualification: "",
      beforeInterview: "",
      realEstateExperience: "",
      designation: "",
    },
    validationSchema: InterviewSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);

        const { data } = await API_AXIOS.post(Apis.hrmsInterview, values);
        toast.success(data?.message || "Candidate detail add succesfully");
        resetForm();
        navigate("/HrManagement/interview");
        if (refetch) refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    const getReferred = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsUser}`);
        setReferredOption(
          data?.data?.map((us) => ({ value: us._id, label: us.name }))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (!id) getReferred();
  }, [id]);

  const handleFormChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFieldValue(name, value);
  };

  const handleBack = () => {
    window.history.back();
  };

  const handlePhoneInputChange = (phone) => {
    setFieldValue("mobile", phone);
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
                label="First Name"
                name="name"
                placeholder="First Name"
                value={values.name}
                onChange={handleChange}
              />
              {errors.name && touched.name ? (
                <Box sx={{ color: "red" }}>{errors.name}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label="Last Name"
                name="lastName"
                placeholder="Last Name"
                value={values.lastName}
                onChange={handleChange}
              />
              {errors.lastName && touched.lastName ? (
                <Box sx={{ color: "red" }}>{errors.lastName}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <>
                <Typography
                  sx={{
                    color: "#000000",
                    fontWeight: "600",
                    fontSize: "15px",
                    marginBottom: "2px",
                    "@media(max-width:600px)": {
                      fontSize: "13px",
                    },
                  }}
                >
                  Mobile Number
                </Typography>
                <PhoneInput
                  inputStyle={{
                    width: "100%",
                  }}
                  defaultCountry="ae"
                  placeholder="Mobile Number"
                  value={values.mobile}
                  onChange={handlePhoneInputChange}
                />
                {errors.mobile && touched.mobile && (
                  <Box sx={{ color: "red", fontSize: "13px", mt: "4px" }}>
                    {errors.mobile}
                  </Box>
                )}
              </>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label={"Email Address"}
                name="email"
                placeholder="Email Address"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                // error={errors.email}
              />
              {errors.email && touched.email ? (
                <Box sx={{ color: "red" }}>{errors.email}</Box>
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
                Date & Time
              </Typography>
              <DateTimePicker
                value={values.date}
                disablePast
                format="DD/MM/YYYY HH:mm A"
                onChange={(newValue) => setFieldValue("date", newValue)}
                sx={{ width: "100%" }}
                slotProps={{
                  field: {
                    size: "small",
                    marginTop: 0,
                  },
                }}
              />
              {errors.date && touched.date ? (
                <Box sx={{ color: "red" }}>{errors.date}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label={"Real Estate Experience"}
                name="realEstateExperience"
                placeholder="Enter Experience"
                value={values.realEstateExperience}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.realEstateExperience && touched.realEstateExperience ? (
                <Box sx={{ color: "red" }}>{errors.realEstateExperience}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                value={values.qualification}
                placeholder={"Select"}
                name="qualification"
                handleChange={handleChange}
                label="Qualification"
                items={qualification}
              />
              {errors.qualification && touched.qualification ? (
                <Box sx={{ color: "red" }}>{errors.qualification}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                value={values.referredBy}
                name="referredBy"
                handleChange={handleFormChange}
                handleBlur={handleBlur}
                label="Referred By"
                items={referredOption}
              />
              {errors.referredBy && touched.referredBy ? (
                <Box sx={{ color: "red" }}>{errors.referredBy}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomSelect
                value={values.designation}
                placeholder={"Select"}
                name="designation"
                handleChange={handleChange}
                label="Designation"
                items={designation}
              />
              {errors.designation && touched.designation ? (
                <Box sx={{ color: "red" }}>{errors.designation}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                CV Before Interview
              </Typography>
              <FileUpload
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) =>
                  setFieldValue("beforeInterview", data.urls[0])
                }
                labelSx={{ mb: 0 }}
              />
              {errors.beforeInterview && touched.beforeInterview ? (
                <Box sx={{ color: "red" }}>{errors.beforeInterview}</Box>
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

export default HrAddInterview;
