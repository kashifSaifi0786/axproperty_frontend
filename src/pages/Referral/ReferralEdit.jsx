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
      clientName: "",
      email: "",
      mobile: "",
      developerName: "",
      passportNumber: "",
      eidNumber: "",
      nationality: "",
      address: "",
      unitName: "",
      projectNumber: "",
      passportDocument: "",
      visaDocument: "",
      eidDocument: "",
      referralAmount: "",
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
      setFieldValue("unitName", booking?.unit || "");
      setFieldValue("projectNumber", booking?.projectName || "");
      setFieldValue("developerName", booking?.developer?.name || "");
      if (type === "clientLoyality") {
        setFieldValue("referralAmount", booking?.clientLoyalty || "");
      } else if (type === "bookingRefferal") {
        setFieldValue("referralAmount", booking?.brokerReferral || "");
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
                name="clientName"
                placeholder="Enter Name"
                value={values.clientName}
                onChange={handleChange}
              />
              {errors.clientName && touched.clientName ? (
                <Box sx={{ color: "red" }}>{errors.clientName}</Box>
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
                name="passportNumber"
                placeholder="Enter Passport Number"
                value={values.passportNumber}
                onChange={handleChange}
              />
              {errors.passportNumber && touched.passportNumber ? (
                <Box sx={{ color: "red" }}>{errors.passportNumber}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="EID"
                name="eidNumber"
                placeholder="Enter EID"
                value={values.eidNumber}
                onChange={handleChange}
              />
              {errors.eidNumber && touched.eidNumber ? (
                <Box sx={{ color: "red" }}>{errors.eidNumber}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Nationality"
                name="nationality"
                placeholder="Enter Nationality"
                value={values.nationality}
                onChange={handleChange}
              />
              {errors.nationality && touched.nationality ? (
                <Box sx={{ color: "red" }}>{errors.nationality}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Address"
                name="address"
                placeholder="Enter Address"
                value={values.address}
                onChange={handleChange}
              />
              {errors.address && touched.address ? (
                <Box sx={{ color: "red" }}>{errors.address}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Unit Number"
                name="unitName"
                placeholder="Enter Unit Number"
                value={values.unitName}
                onChange={handleChange}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Project Name"
                name="projectNumber"
                placeholder="Enter Project Name"
                value={values.projectNumber}
                onChange={handleChange}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <CustomTextInput
                label="Developer Name"
                name="developerName"
                placeholder="Enter developer Name"
                value={values.developerName}
                onChange={handleChange}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Referral Amount"
                name="referralAmount"
                placeholder="Enter Referral Amount"
                value={values.referralAmount}
                onChange={handleChange}
                disabled
              />
            </Grid>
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
                onChange={(data) =>
                  setFieldValue("passportDocument", data.urls[0])
                }
              />
              {errors.passportDocument && touched.passportDocument ? (
                <Box sx={{ color: "red" }}>{errors.passportDocument}</Box>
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
                onChange={(data) => setFieldValue("visaDocument", data.urls[0])}
              />
              {errors.visaDocument && touched.visaDocument ? (
                <Box sx={{ color: "red" }}>{errors.visaDocument}</Box>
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
                onChange={(data) => setFieldValue("eidDocument", data.urls[0])}
              />
              {errors.eidDocument && touched.eidDocument ? (
                <Box sx={{ color: "red" }}>{errors.eidDocument}</Box>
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
