import React, { useEffect, useState } from "react";
import { Box, Grid, TextField, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../../http/interceptor";
import { Formik, useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import dayjs from "dayjs";
import { PhoneInput } from "react-international-phone";
import { designation } from "../../../utils/menuItems";
import * as XLSX from "xlsx";
import FileUpload from "../../../components/FileUpload";
import { useDispatch } from "react-redux";
import { PostInterviewSchema } from "../../../utils/validation";

const HrPostInterview = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const candidateId = searchParams.get("candidateId");
  const [loading, setLoading] = useState(false);
  const [pnlOption, setPnlOption] = useState([]);
  const [reportingOption, setReportingOption] = useState([]);
  const dispatch = useDispatch();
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
      remarks: "",
      reportingManager: "",
      salaryOffered: "",
      designation: "",
      joiningDate: "",
      offerAccepted: "",
      offerLetter: "",
      afterInterview: "",
      pnl: "",
    },
    validationSchema: PostInterviewSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const payload = {
          candidateId: candidateId,
          salaryOffered: values.salaryOffered,
          offerAccepted: values.offerAccepted === "yes",
          joiningDate: values.joiningDate,
          designation: values.designation,
          reportingManager: values.reportingManager,
          pnl: values.pnl || "string",
          remarks: values.remarks,
          offerLetter: values.offerLetter || "string",
          afterInterview: values.afterInterview || "string",
        };

        const { data } = await API_AXIOS.post(
          Apis.hrmsPostInterviewProcess,
          payload
        );

        toast.success(data?.message || "post Interview add successfully");
        if (refetch) refetch();
        resetForm();
        navigate("/HrManagement/interview");
        dispatch({
          type: "hrmsApi/util/invalidateTags",
          payload: ["Interviews"],
        });
      } catch (error) {
        console.error("Error submitting post interview process:", error);
        toast.error(
          error?.response?.data?.message || "Something went wrong. Try again."
        );
      } finally {
        setLoading(false);
      }
    },
  });

  const handleBack = () => {
    window.history.back();
  };

  useEffect(() => {
    const getPnl = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsUser}`);
        setPnlOption(
          data?.data?.map((us) => ({ value: us._id, label: us.name }))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (!id) getPnl();
  }, [id]);
  useEffect(() => {
    const getReporting = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsUser}`);
        setReportingOption(
          data?.data?.map((us) => ({ value: us._id, label: us.name }))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (!id) getReporting();
  }, [id]);

  const handleFormChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFieldValue(name, value);
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      {/* {Back Botton} */}
      <BackBox onClick={handleBack} />
      <Box>
        <CustomBox style={{ border: "1px solid #463812" }}>
          {/* <CommonHeader title={id ? "Update User" : "Add User"} /> */}
          <CommonHeader title={"Post Interview Process"} />
          <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
            <Grid item xs={12} sm={6} md={6}>
              <Typography fontWeight={600} mb={1}>
                Confirmation of Offer Acceptance
              </Typography>
              <Box display="flex" gap={4}>
                <label
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <input
                    type="radio"
                    name="offerAccepted"
                    value="yes"
                    checked={values.offerAccepted === "yes"}
                    onChange={handleChange}
                    style={{ width: 20, height: 20 }}
                  />
                  Yes
                </label>
                <label
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <input
                    type="radio"
                    name="offerAccepted"
                    value="no"
                    checked={values.offerAccepted === "no"}
                    onChange={handleChange}
                    style={{ width: 20, height: 20 }}
                  />
                  No
                </label>
              </Box>
              {errors.offerAccepted && touched.offerAccepted ? (
                <Box sx={{ color: "red" }}>{errors.offerAccepted}</Box>
              ) : null}
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label="Salary Offered"
                name="salaryOffered"
                placeholder="Enter Salary"
                value={values.salaryOffered}
                onChange={handleChange}
              />
              {errors.salaryOffered && touched.salaryOffered ? (
                <Box sx={{ color: "red" }}>{errors.salaryOffered}</Box>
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
            <Grid item xs={12} sm={6} md={6}>
              <SimpleDatePicker
                label={"Joining Date"}
                value={values.joiningDate}
                onChange={(newValue) => setFieldValue("joiningDate", newValue)}
              />
              {errors.joiningDate && touched.joiningDate ? (
                <Box sx={{ color: "red" }}>{errors.joiningDate}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                value={values.pnl}
                name="pnl"
                handleChange={handleFormChange}
                // handleChange={(v) =>
                //   setFieldValue("srManager", v?.target?.value)
                // }
                handleBlur={handleBlur}
                label="PnL"
                items={pnlOption}
              />
              {errors.pnl && touched.pnl ? (
                <Box sx={{ color: "red" }}>{errors.pnl}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                value={values.reportingManager}
                name="reportingManager"
                handleChange={handleFormChange}
                // handleChange={(v) =>
                //   setFieldValue("srManager", v?.target?.value)
                // }
                handleBlur={handleBlur}
                label="Reporting Manager"
                items={reportingOption}
              />
              {errors.reportingManager && touched.reportingManager ? (
                <Box sx={{ color: "red" }}>{errors.reportingManager}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 1,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Offer Letter
              </Typography>
              <FileUpload
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) => setFieldValue("offerLetter", data.urls[0])}
              />
              {errors.offerLetter && touched.offerLetter ? (
                <Box sx={{ color: "red" }}>{errors.offerLetter}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 1,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                After Interview
              </Typography>
              <FileUpload
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) =>
                  setFieldValue("afterInterview", data.urls[0])
                }
              />
              {errors.afterInterview && touched.afterInterview ? (
                <Box sx={{ color: "red" }}>{errors.afterInterview}</Box>
              ) : null}
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 1,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Remarks
              </Typography>
              <TextField
                // label="Remarks"
                name="remarks"
                placeholder="Enter remarks"
                value={values.remarks}
                onChange={handleChange}
                fullWidth
                multiline
                minRows={3}
              />
              {errors.remarks && touched.remarks ? (
                <Box sx={{ color: "red" }}>{errors.remarks}</Box>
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

export default HrPostInterview;
