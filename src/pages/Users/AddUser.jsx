import { Box, Button, Grid, TextField } from "@mui/material";
import React, { useState } from "react";
import Header from "../../components/User/Header";
import BasicSelect from "../../components/BasicSelect";
import { userTypeArr } from "../../utils/menuItems";
import { Formik } from "formik";
import { UserSchema } from "../../utils/validation";
import { API_AXIOS } from "../../http/interceptor";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../../store/reducers/user";
import Apis from "../../utils/apis";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import LoadButton from "../../components/LoadButton";

const AddUser = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const user = users.find((user) => user._id === id) || {};
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "",
  });

  return (
    <>
      <Header />
      <Box
        sx={{
          p: "2.8rem",
          border: "1px solid",
          borderColor: "custom.main",
          borderRadius: 2,
          bgcolor: "#FCFAFA",
          "@media(max-width: 600px)": {
            p: "18px",
          },
        }}
      >
        <Formik
          initialValues={values}
          validationSchema={UserSchema}
          onSubmit={async (values) => {
            setLoading(true);
            try {
              if (id) {
                const { data } = await API_AXIOS.post(
                  `${Apis.userUpdateById}/${id}`,
                  values
                );

                toast.success(data);
              } else {
                await API_AXIOS.post(Apis.users, values);

                toast.success("User created successfully");
              }

              dispatch(getUsers());
              navigate("/users");
            } catch (err) {
              toast.error(err?.response?.data || err);
            }
            setLoading(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  User Information
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    size="small"
                    fullWidth
                  />
                  {errors.name && touched.name ? (
                    <Box sx={{ color: "red" }}>{errors.name}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Email Address"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    size="small"
                    fullWidth
                  />
                  {errors.email && touched.email ? (
                    <Box sx={{ color: "red" }}>{errors.email}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    name="role"
                    label={"Role"}
                    value={values.role}
                    handleChange={handleChange}
                    size="small"
                    items={[
                      { value: "sub_admin", label: "Sub Admin" },
                      ...userTypeArr,
                    ]}
                  />
                  {errors.role && touched.role ? (
                    <Box sx={{ color: "red" }}>{errors.role}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} md={4}>
                  <LoadButton
                    type="submit"
                    loading={loading}
                    variant="contained"
                    color="custom"
                  >
                    {id ? "Update User" : "Create User"}
                  </LoadButton>
                  {/* <Button
                    type="submit"
                    variant="contained"
                    color="custom"
                  ></Button> */}
                </Grid>
              </Grid>
            </form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default AddUser;
