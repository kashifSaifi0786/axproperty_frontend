import React, { useState } from "react";

import { Box, TextField, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LoadButton from "../../components/LoadButton";
import Divider from "@mui/material/Divider";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Formik } from "formik";
import { ForgetChangeSchema } from "../../utils/validation";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const Forget = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleBack = () => {
    navigate("/auth/Login");
  };

  return (
    <>
      <Box sx={{ padding: "2rem 1rem" }}>
        <Box
          sx={{
            textAlign: "center",
            border: "1px solid #FFC857",
            width: "25rem",
            margin: "auto",
            padding: "1.7rem",
            borderRadius: "6px",
            "@media(max-width: 600px)": {
              width: "inherit",
            },
          }}
        >
          <Box onClick={handleBack} sx={{ display: "flex" }}>
            <Typography sx={{ textAlign: "left", cursor: "pointer" }}>
              {" "}
              <ArrowBackIcon />
            </Typography>
            <Box>
              <Typography
                sx={{
                  fontSize: "9px",
                  margin: "6px",
                  color: "black",
                  fontWeight: "600",
                }}
              >
                Back
              </Typography>
              <Divider
                sx={{
                  backgroundColor: "black",
                  width: "1.5rem",
                  margin: "auto",
                }}
              />
            </Box>
          </Box>
          <Typography
            variant="h5"
            sx={{ textAlign: "center", fontWeight: "600" }}
          >
            Forget Password
          </Typography>
          <Typography sx={{ textAlign: "center", mt: 3, fontWeight: "600" }}>
            Change Password
          </Typography>
          <Divider
            sx={{ backgroundColor: "#FFC857", width: "11rem", margin: "auto" }}
          />
          <Typography sx={{ textAlign: "center", mt: 1, fontSize: "12px" }}>
            The session will expire within 5 mins
          </Typography>
          <Box sx={{ justifyContent: "center", marginTop: "1rem" }}>
            <Formik
              initialValues={values}
              validationSchema={ForgetChangeSchema}
              onSubmit={async (values) => {
                if (!token) {
                  return;
                }
                setLoading(true);
                try {
                  const { data } = await API_AXIOS.post(Apis.setPassword, {
                    password: values.password,
                    token,
                  });
                  toast.success(data);
                  navigate("/auth/login");
                } catch (err) {
                  toast.error(err.response.data);
                }
                setLoading(false);
              }}
            >
              {({ values, errors, handleChange, handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                  <TextField
                    sx={{ marginTop: "2rem" }}
                    label="New Password"
                    size="small"
                    placeholder="Enter New Password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                  <Typography
                    sx={{ color: "red", textAlign: "left", fontSize: "11px" }}
                  >
                    {errors.password}
                  </Typography>
                  <TextField
                    sx={{ marginTop: "2rem" }}
                    label=" Confirm Password"
                    size="small"
                    fullWidth
                    placeholder="confirm Your Password"
                    name="confirmPassword"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    variant="outlined"
                  />
                  <Typography
                    sx={{ color: "red", textAlign: "left", fontSize: "11px" }}
                  >
                    {errors.confirmPassword}
                  </Typography>
                  <LoadButton
                    loading={loading}
                    type="submit"
                    color="custom"
                    variant="contained"
                    sx={{ mt: 2 }}
                  >
                    Submit
                  </LoadButton>
                </form>
              )}
            </Formik>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Forget;
