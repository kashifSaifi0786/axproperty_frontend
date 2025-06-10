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

const ReferralEdit = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const [passportup, setPassportup] = useState(null);
  const [visa, setVisa] = useState(null);
  const [eidup, setEidup] = useState(null);
  const {
    values,
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useFormik({
    initialValues: {
      name: "",
      email: "",
      mobile: "",
      referredBy: "",
      developer: "",
      passport: "",
      eid: "",
      nationality: "",
      address: "",
      unit: "",
      project: "",
      amount: "",
    },
    onSubmit: (values) => {
      console.log("Submitted Values:", values);
      console.log("PASSPORT:", passportup);
      console.log("VISA:", visa);
      console.log("EID:", eidup);
      resetForm();
    },
  });

  const handlePhoneInputChange = (phone) => {
    setFieldValue("mobile", phone);
  };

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
                name="name"
                placeholder="Enter Name"
                value={values.name}
                onChange={handleChange}
                // error={errors.name}
              />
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
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Passport Number"
                name="passport"
                placeholder="Enter Passport Number"
                value={values.passport}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="EID"
                name="eid"
                placeholder="Enter EID"
                value={values.eid}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Nationality"
                name="nationality"
                placeholder="Enter Nationality"
                value={values.nationality}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Address"
                name="address"
                placeholder="Enter Address"
                value={values.address}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Unit Number"
                name="unit"
                placeholder="Enter Unit Number"
                value={values.unit}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Project Name"
                name="project"
                placeholder="Enter Project Name"
                value={values.project}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <CustomTextInput
                label="Developer Name"
                name="developer"
                placeholder="Enter developer Name"
                value={values.developer}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextInput
                label="Referral Amount"
                name="amount"
                placeholder="Enter Referral Amount"
                value={values.amount}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <CustomSelect
                value={values.referredBy}
                placeholder={"Select"}
                name="referredBy"
                handleChange={handleChange}
                label="Status"
                items={referredBy}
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
                onChange={(data) => setFieldValue("passportup", data.urls[0])}
              />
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
                onChange={(data) => setFieldValue("eidup", data.urls[0])}
              />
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
