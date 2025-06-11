import React, { useEffect, useState } from "react";
import { Box, Grid, TextField, Typography } from "@mui/material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Formik, useFormik } from "formik";
import dayjs from "dayjs";
import { PhoneInput } from "react-international-phone";
import * as XLSX from "xlsx";
import { qualification, referredBy } from "../../utils/menuItems";
import SimpleDatePicker from "../../components/HrManagements/SimpleDatePicker";
import CustomTextInput from "../../components/HrManagements/CustomInput";
import { CommonHeader } from "../../components/HrManagements/CommonHeader";
import CustomSelect from "../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../components/HrManagements/CustomBottom";
import { CustomBox } from "../../components/HrManagements/CustomBox";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import DetailsHeader from "../../components/HrManagements/DetailsHeader";
import FileUpload from "../../components/FileUpload";
import { useGetBookingDetailsByIdQuery } from "../../store/services/bookingDetail";
import { ReferralEditSchema } from "../../utils/validation";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const ReferralEdit = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const type = searchParams.get("type");
  const [loading, setLoading] = useState(false);
  const [passportup, setPassportup] = useState(null);
  const [visa, setVisa] = useState(null);
  const [eidup, setEidup] = useState(null);
  const {
    data: booking,
    isFetching,
    refetch,
  } = useGetBookingDetailsByIdQuery(id);

  const {
    values,
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      clinetName: "",
      email: "",
      mobile: "",
      DeveloperName: "",
      Passport_number: "",
      Eid: "",
      Nationality: "",
      Address: "",
      UnitName: "",
      ProjectNumber: "",
      passport: "",
      visa: "",
      Eid_document: "",
      RefferalAmount: "",
    },
    validationSchema: ReferralEditSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const { data } = await API_AXIOS.post(
          `${Apis.referralAdd}/${id}/${type}`,
          values
        );
        toast.success(data?.message || "Referral add successfully");
        resetForm();
        navigate("/referral");
        refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const handlePhoneInputChange = (phone) => {
    setFieldValue("mobile", phone);
  };

  useEffect(() => {
    if (booking) {
      setFieldValue("UnitName", booking?.unit || "");
      setFieldValue("ProjectNumber", booking?.projectName || "");
      setFieldValue("DeveloperName", booking?.developer?.name || "");
      if (type === "clientLoyality") {
        setFieldValue("RefferalAmount", booking?.clientLoyalty || "");
      } else if (type === "bookingRefferal") {
        setFieldValue("RefferalAmount", booking?.brokerReferral || "");
      }
    }
  }, [booking, type, setFieldValue]);

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      {/* {Back Botton} */}
      <Box
        sx={{
          fontWeight: 800,
          fontSize: { xs: "1.5rem", md: "1.8rem" },
        }}
        marginBottom={"1rem"}
      >
        Referrals
        <Breadcrumbs />
      </Box>
      <Box>
        <CustomBox style={{ border: "1px solid #463812" }}>
          {/* <CommonHeader title={id ? "Update User" : "Add User"} /> */}
          <CommonHeader title={"Referral Edit"} />
          <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Name"
                name="clinetName"
                placeholder="Enter Name"
                value={values.clinetName}
                onChange={handleChange}
              />
              {errors.clinetName && touched.clinetName ? (
                <Box sx={{ color: "red" }}>{errors.clinetName}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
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
                  placeholder="Enter Mobile Number"
                  value={values.mobile}
                  onChange={handlePhoneInputChange}
                />
              </>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label={"Email Address"}
                name="email"
                placeholder="Enter Email Address"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                // error={errors.email}
              />
              {errors.email && touched.email ? (
                <Box sx={{ color: "red" }}>{errors.email}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Passport Number"
                name="Passport_number"
                placeholder="Enter Passport Number"
                value={values.Passport_number}
                onChange={handleChange}
              />
              {errors.Passport_number && touched.Passport_number ? (
                <Box sx={{ color: "red" }}>{errors.Passport_number}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="EID"
                name="Eid"
                placeholder="Enter EID"
                value={values.Eid}
                onChange={handleChange}
              />
              {errors.Eid && touched.Eid ? (
                <Box sx={{ color: "red" }}>{errors.Eid}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Nationality"
                name="Nationality"
                placeholder="Enter Nationality"
                value={values.Nationality}
                onChange={handleChange}
              />
              {errors.Nationality && touched.Nationality ? (
                <Box sx={{ color: "red" }}>{errors.Nationality}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Address"
                name="Address"
                placeholder="Enter Address"
                value={values.Address}
                onChange={handleChange}
              />
              {errors.Address && touched.Address ? (
                <Box sx={{ color: "red" }}>{errors.Address}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Unit Number"
                name="UnitName"
                placeholder="Enter Unit Number"
                value={values.UnitName}
                onChange={handleChange}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Project Name"
                name="ProjectNumber"
                placeholder="Enter Project Name"
                value={values.ProjectNumber}
                onChange={handleChange}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <CustomTextInput
                label="Developer Name"
                name="DeveloperName"
                placeholder="Enter developer Name"
                value={values.DeveloperName}
                onChange={handleChange}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Referral Amount"
                name="RefferalAmount"
                placeholder="Enter Referral Amount"
                value={values.RefferalAmount}
                onChange={handleChange}
                disabled
              />
            </Grid>
            {/* <Grid item xs={12} sm={4}>
              <CustomSelect
                value={values.referredBy}
                placeholder={"Select"}
                name="referredBy"
                handleChange={handleChange}
                label="Status"
                items={referredBy}
              />
            </Grid> */}
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Documents Upload"} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 1,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Passport
              </Typography>
              <FileUpload
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) => setFieldValue("passport", data.urls[0])}
              />
              {errors.passport && touched.passport ? (
                <Box sx={{ color: "red" }}>{errors.passport}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 1,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Visa
              </Typography>
              <FileUpload
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) => setFieldValue("visa", data.urls[0])}
              />
              {errors.visa && touched.visa ? (
                <Box sx={{ color: "red" }}>{errors.visa}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 1,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                EID
              </Typography>
              <FileUpload
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) => setFieldValue("Eid_document", data.urls[0])}
              />
              {errors.Eid_document && touched.Eid_document ? (
                <Box sx={{ color: "red" }}>{errors.Eid_document}</Box>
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

export default ReferralEdit;
