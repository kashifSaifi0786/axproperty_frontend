import React, { useEffect, useState } from "react";
import { Box, Grid, TextField, Typography } from "@mui/material";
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
import { AllowanceSchema } from "../../../utils/validation";

const AddGroup = () => {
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
      description: "",
    },
    validationSchema: AllowanceSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        if (id) {
          const { data } = await API_AXIOS.put(
            `${Apis.updateGroup}/${id}`,
            values
          );
          toast.success(data?.message || "Group updated successfully");
        } else {
          const { data } = await API_AXIOS.post(Apis.addGroup, values);
          toast.success(data?.message || "Shift created successfully");
          resetForm();
        }

        navigate("/HrManagement/allowance");
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (shiftData) {
      setFieldValue("name", shiftData?.name || "");
      setFieldValue("description", shiftData?.description || "");
    }
  }, [shiftData, setFieldValue]);

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <CustomBox style={{ border: "1px solid #463812" }}>
        <CommonHeader title={id ? "Update Group" : "Add Group"} />
        <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label="Group Name"
              name="name"
              placeholder="Group Name"
              value={values?.name}
              onChange={handleChange}
            />
            {errors?.name && touched?.name && (
              <Box sx={{ color: "red" }}>{errors?.name}</Box>
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={6} />
          <Grid item xs={12} sm={12} md={12}>
            <Typography
              sx={{
                fontSize: 16,
                mb: 0,
                fontWeight: 600,
                color: "#000000",
              }}
            >
              Description
            </Typography>
            <TextField
              name="description"
              value={values?.description}
              onChange={handleChange}
              onBlur={handleBlur}
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              placeholder="Enter description here"
            />
            {errors.description && touched.description && (
              <Box sx={{ color: "red" }}>{errors.description}</Box>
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

export default AddGroup;
