import React, { useEffect, useState } from "react";
import { Close } from "@mui/icons-material";
import Divider from "@mui/material/Divider";
import { Box, Typography } from "@mui/material";
import OtpInput from "react-otp-input";
import LoadButton from "../LoadButton";
import { Formik } from "formik";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const OtpVerify = ({ handleClose, handleOpenConduct, id }) => {
  const [loading, setLoading] = useState(false);
  const [expirationTime, setExpirationTime] = useState(300);
  

  useEffect(() => {
    const fetchExpiration = () => {
      const time = { expirationTime: 300 };
      setExpirationTime(time.expirationTime);
      const timer = setInterval(() => {
        setExpirationTime((prevTime) => {
          const newTime = Math.max(0, prevTime - 1);
          if (newTime === 0) {  
            handleClose();
          }
          return newTime;
        });
      }, 1000);
  
      return () => clearInterval(timer);
    };
    fetchExpiration();
  }, [handleClose]);

  return (
    <>
      <Box
        sx={{
          width: "300px",
          textAlign: "center",
          "@media(max-width: 600px)": {
            width: "270px",
          },
        }}
      >
        <Typography sx={{ textAlign: "right" }}>
          <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
        </Typography>

        <Typography
          sx={{
            color: "#000000",
            fontSize: "25px",
            fontWeight: 400,
            textAlign: "center",
          }}
        >
          OTP Verification
        </Typography>
        <Divider
          sx={{ backgroundColor: "#FFC857", width: "13rem", margin: "auto" }}
        />
        <Typography
          sx={{
            color: "#000000",
            fontSize: "14px",
            fontWeight: "300",
            marginTop: 3,
            fontFamily: "roboto",
          }}
        >
          Kindly ask your lead/client to provide the otp sent to there mobile
          number
        </Typography>
        <Typography
          sx={{
            color: "#000000",
            fontSize: "14px",
            fontWeight: "300",
            marginTop: 1,
            fontFamily: "roboto",
          }}
        >
          {`The session will expire in ${Math.floor(
            expirationTime / 60
          )} mins and ${expirationTime % 60} seconds`}
        </Typography>
        <Typography
          sx={{
            color: "#000000",
            fontSize: "18px",
            fontWeight: "500",
            textAlign: "center",
            marginTop: 3,
          }}
        >
          OTP
        </Typography>
        <Formik
          initialValues={{
            otp: "",
          }}
          validate={(values) => {
            const errors = {};
            if (!values.otp) {
              errors.otp = "Please Enter OTP";
            } else if (values?.otp?.length !== 4) {
              errors.otp = "Please Enter correct OTP";
            }
            return errors;
          }}
          onSubmit={async (values) => {
            setLoading(true);
            try {
              const { data } = await API_AXIOS.post(
                `${Apis.meetingOtpVerify}/${id}`,
                values
              );
              handleOpenConduct(data?.token);
              handleClose();
            } catch (err) {
              toast.error(err.response.data);
              console.log("err", err);
            }
            setLoading(false);
          }}
        >
          {({ values, errors, handleChange, handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <OtpInput
                containerStyle={{
                  display: "flex",
                  gap: 10,
                  justifyContent: "center",
                  marginTop: 4,
                }}
                inputStyle={{
                  width: "40px",
                  height: "40px",
                  fontSize: "15px",
                  border: "0.5px solid #000000",
                  borderRadius: "11.7px",
                }}
                name="otp"
                isInputNum={true}
                value={values.otp}
                onChange={(otp) =>
                  handleChange({ target: { name: "otp", value: otp } })
                }
                numInputs={4}
                renderInput={(props) => <input {...props} />}
              />
              <Typography
                sx={{
                  color: "red",
                  textAlign: "center",
                  fontSize: "11px",
                  marginTop: 1,
                }}
              >
                {errors.otp}
              </Typography>
              <LoadButton
                type="submit"
                loading={loading}
                onClick={handleSubmit}
                color="custom"
                variant="contained"
                sx={{ mt: 4, width: "40%", marginBottom: "15px" }}
              >
                Submit
              </LoadButton>
            </form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default OtpVerify;
