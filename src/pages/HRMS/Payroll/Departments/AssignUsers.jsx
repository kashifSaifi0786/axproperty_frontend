import React, { useState } from "react";
import { BackBox } from "../../../../components/HrManagements/BackBox";
import { Box, Container, Grid, Typography } from "@mui/material";
import { CustomBox } from "../../../../components/HrManagements/CustomBox";
import PaginatedSearch from "../../../../components/PaginatedSearch";
import Apis from "../../../../utils/apis";
import { useFormik } from "formik";
import { CustomBottom } from "../../../../components/HrManagements/CustomBottom";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../../../http/interceptor";
import { useNavigate } from "react-router-dom";
import { departmentApi } from "../../../../store/services/department";
import { useDispatch } from "react-redux";

const AssignUsers = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { values, setFieldValue, isSubmitting, handleSubmit } = useFormik({
    initialValues: {
      users: [],
      department: "",
    },
    onSubmit: async (values, { setSubmitting }) => {
      try {
        console.log(values);

        const { data } = await API_AXIOS.post(
          `${Apis.assignDepartments}`,
          values
        );

        toast.success(data?.message);
        dispatch(departmentApi.util.invalidateTags(["Departments"]));
        navigate("/HrManagement/payroll/department");
      } catch (err) {
        toast.error(err.response.data);
        console.log("err", err);
      } finally {
        setSubmitting(false);
      }
    },
  });
  return (
    <Container>
      <BackBox />
      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
        <Box
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            width: "fit-content",
          }}
          borderBottom={"1px solid #FFC857"}
        >
          Department
        </Box>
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
              Select Users
            </Typography>
            <PaginatedSearch
              initialValue={values.users}
              finalValue={(v) => setFieldValue("users", v)}
              isMulti
              getOptionLabel={(option) => option?.name}
              api={Apis.hrmsUser}
              apiParams={{ status: "approved" }}
              placeholder={"Select Users"}
            />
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
              Select Department
            </Typography>
            <PaginatedSearch
              initialValue={values.department}
              finalValue={(v) => setFieldValue("department", v)}
              placeholder={"Select Department"}
              getOptionLabel={(option) => option?.name}
              api={Apis.departments}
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
          loading={isSubmitting}
          onClick={handleSubmit}
        >
          Submit
        </CustomBottom>
      </CustomBox>
    </Container>
  );
};

export default AssignUsers;
