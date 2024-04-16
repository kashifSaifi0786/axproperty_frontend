import React, { useEffect, useState } from "react";
import { Grid, Typography } from "@mui/material";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { Box } from "@mui/material";
import { useSearchParams, useNavigate } from "react-router-dom";
import { API_AXIOS_MULTIPART } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";

const UserIdProof = ({ onNext, onPrev, user }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const id = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const token = searchParams.get("token");
  const [passportFile, setPassportFile] = useState([])
  const [visaFile, setVisaFile] = useState([])


  const [values, setValues] = useState({
    passport: {
      passNumber: "",
      passDateOfIssue: "",
      passExpiry: "",
    },
    visa: {
      vType: "",
      vExpiry: "",
    },
  });

  useEffect(() => {
    setValues((state) => ({
      passport: {
        passNumber: user?.passport?.passNumber || "",
        passDateOfIssue: dayjs(user?.passport?.passDateOfIssue) || "",
        passExpiry: dayjs(user?.passport?.passExpiry) || "",
      },
      visa: {
        vType: user?.visa?.vType || "",
        vExpiry: dayjs(user?.visa?.vExpiry) || "",
      },
    }));
  }, [user]);

  const handleSelcted = (event) => {
    const selectedVisa = event.target.value;
    setValues((prevValues) => ({
      ...prevValues,
      visa: {
        ...prevValues.visa,
        vType: selectedVisa,
      },
    }));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    const [nestedObject, nestedProperty] = name.split(".");
    setValues((prevValues) => ({
      ...prevValues,
      [nestedObject]: {
        ...prevValues[nestedObject],
        [nestedProperty]: value,
      },
    }));
  };

  const visaOption = [
    { value: "visit", label: "Visit" },
    { value: "employment", label: "Employment" },
    { value: "sponsor", label: "Sponsor" },
  ];

  const handleSummit = async () => {
    try {
      const userIdData = {};
      user?.isEditable?.forEach((el) => {
        if (!!values[el]) {
          userIdData[el] = values[el];
        } else {
          let noKey = ["passport", "visa"];
          noKey?.forEach((x) => {
            for (const key in values[x]) {
              if (el === key) {
                let dd = {
                  [el]: values[x][key],
                };
                userIdData[x] = { ...userIdData[x], ...dd };
              }
            }
          });
        }
      });
      const formData = new FormData();
      formData.append("data", JSON.stringify(userIdData));
      formData.append("token", token);
      const passportFileArr = Object?.values(passportFile) || [];
      const visaFileArr =  Object?.values(visaFile) || [];


      passportFileArr?.forEach((passport) => {
        formData.append("passportFile", passport);
      });
      visaFileArr?.forEach((visa) => {
        formData.append("visaFile", visa);
      });

      setLoading(true);
      const { data } = await API_AXIOS_MULTIPART.post(
        `${Apis.updateUser}/${id}`,
        formData
      );
      toast.success(data.message);
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      toast.error(err.response.data);
    }
    setLoading(false);
  };

  return (
    <>
      <Grid container rowSpacing={4} columnSpacing={4} mt={4}>
        <Grid item xs={12} sm={12} md={12}>
          <Typography
            sx={{
              color: "#202020",
              fontSize: "20px",
              fontWeight: "600",
            }}
          >
            ID PROOF
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomTextInput
            label={"Passport Number"}
            name="passport.passNumber"
            value={values.passport.passNumber}
            onChange={handleInputChange}
            placeholder={"Passport Number"}
            disabled={
              user?.isFilled && !user?.isEditable?.includes("passNumber")
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <SimpleDatePicker
            label={"Issue Date"}
            value={values.passport.passDateOfIssue}
            onChange={(newValue) =>
              setValues((prevValues) => ({
                ...prevValues,
                passport: {
                  ...prevValues.passport,
                  passDateOfIssue: newValue,
                },
              }))
            }
            disabled={
              user?.isFilled && !user?.isEditable?.includes("passDateOfIssue")
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <SimpleDatePicker
            label={"Expiry Date"}
            value={values.passport.passExpiry}
            onChange={(newValue) =>
              setValues((prevValues) => ({
                ...prevValues,
                passport: {
                  ...prevValues.passport,
                  passExpiry: newValue,
                },
              }))
            }
            disabled={
              user?.isFilled && !user?.isEditable?.includes("passExpiry")
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomSelect
            value={values?.visa?.vType}
            handleChange={handleSelcted}
            label="Visa Type"
            items={visaOption}
            disabled={user?.isFilled && !user?.isEditable?.includes("vType")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <SimpleDatePicker
            label={"Visa Expiry Date"}
            value={values.visa?.vExpiry}
            onChange={(newValue) =>
              setValues((prevValues) => ({
                ...prevValues,
                visa: {
                  ...prevValues.visa,
                  vExpiry: newValue,
                },
              }))
            }
            disabled={user?.isFilled && !user?.isEditable?.includes("vExpiry")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomFileInput
            label={"PassPort"}
            file="passportFile"
            onChange={(e) => {
              setPassportFile(e.target.files);
            }}
            // disabled={
            //   user?.isFilled &&
            //   !user?.isEditable?.includes("bankStatements")
            // }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomFileInput
            label={"Visa"}
            file="visaFile"
            onChange={(e) => {
              setVisaFile(e.target.files);
            }}
            // disabled={
            //   user?.isFilled &&
            //   !user?.isEditable?.includes("bankStatements")
            // }
          />
        </Grid>
      </Grid>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
        <CustomBottom
          onClick={onPrev}
          hoverColor={{ backgroundColor: "#8F9BB3" }}
          style={{
            marginTop: "2rem",
            width: "25%",
            backgroundColor: "#8F9BB3",
            "@media(max-width: 900px)": {
              width: "40%",
              "@media(max-width: 600px)": {
                width: "90%",
              },
            },
          }}
        >
          Previous
        </CustomBottom>
        <CustomBottom
          style={{
            marginTop: "2rem",
            width: "25%",
            "@media(max-width: 900px)": {
              width: "40%",
              "@media(max-width: 600px)": {
                justifyContent: "center",
                width: "90%",
              },
            },
          }}
          onClick={handleSummit}
          loading={loading}
        >
          Submit
        </CustomBottom>
      </Box>
    </>
  );
};

export default UserIdProof;
