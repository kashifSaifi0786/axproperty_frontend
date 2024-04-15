import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";
import { Formik } from "formik";
import { useSearchParams } from "react-router-dom";
import { API_AXIOS_MULTIPART } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import dayjs from "dayjs"

import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomSelect from "../../../components/HrManagements/CustomSelect";


export const PersonalInfo = ({ onNext, user }) => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const id = searchParams.get("id");
  const token = searchParams.get("token");
  const name = searchParams.get("name");
  const lastName = searchParams.get("lastName");
  const [bankStatements, setBankStatements] = useState([]);
  const [addressProof, setAddressProof] = useState([]);
  const [values, setValues] = useState({
    name: name || "",
    lastName: lastName || "",
    DOB: "",
    email: "",
    address: {
      currentAdd: "",
      city: "",
      country: "",
      postCode: "",
      permAdd: "",
    },
    bankDetails: {
      nameOnBank: "",
      bankName: "",
      sortCode: "",
      accountNumber: "",
    },
  });

 

  useEffect(() => {
    setValues((state) => ({
      name: user?.name || "",
      lastName: user?.lastName || "",
      email: user?.email  || "",
      DOB: dayjs(user?.DOB) || "",

      address: {
        currentAdd: user?.address?.currentAdd || "",
        city: user?.address?.city || "",
        country: user?.address?.country || "",
        postCode: user?.address?.postCode || "",
        permAdd: user?.address?.permAdd || "",
      },
      bankDetails: {
        nameOnBank: user?.bankDetails?.nameOnBank || "",
        bankName: user?.bankDetails?.bankName || "",
        sortCode: user?.bankDetails?.sortCode || "",
        accountNumber: user?.bankDetails?.accountNumber || "",
      },
    }));
  }, []);

  

  return (
    <Box sx={{ width: "100%" }}>
      <Formik
        initialValues={values}
        enableReinitialize
        onSubmit={async (values) => {
          
          let data = {};
          user?.isEditable?.forEach((el) => {
            if (!!values[el]) {
              data[el] = values[el];
            } else {
              let noKey = ["address", "bankDetails"];
              noKey?.forEach((x) => {
                for (const key in values[x]) {
                  if (el === key) {
                    let dd = {
                      [el]: values[x][key],
                    };
                    data[x] = { ...data[x], ...dd };
                  }
                }
              });
            }
          });
          const formData = new FormData();
          formData.append("data", JSON.stringify(data));
          formData.append("token", token);
          const addressProofArr = Object?.values(addressProof) || [];
          const bankStatementsArr = Object?.values(bankStatements) || [];

          addressProofArr?.forEach((proof) => {
            formData.append("addressProof", proof);
          });

          bankStatementsArr?.forEach((statement) => {
            formData.append("bankStatements", statement);
          });

          try {
            setLoading(true);
            const { data } = await API_AXIOS_MULTIPART.post(
              `${Apis.updateUser}/${id}`,
              formData
            );
            onNext();
          } catch (err) {
            console.log(err);
            toast.error(err.response.data);
          }
          setLoading(false);
        }}
      >
        {({ values, errors, handleBlur, handleChange, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <Grid container rowSpacing={2} columnSpacing={4} mt={2}>
              <Grid item xs={12} sm={12} md={12}>
                <Typography
                  sx={{
                    color: "#202020",
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                >
                  PERSONAL INFORMATION
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"First Name"}
                  name="name"
                  placeholder={"First Name"}
                  value={values.name}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("name")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Last Name"}
                  placeholder={"Last Name"}
                  name="lastName"
                  value={values.lastName}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("lastName")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Email Address"}
                  name="email"
                  placeholder={"Email Address"}
                  value={values.email}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("email")
                  }
                />
              </Grid>
              {/* <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    //value={formData.srManager}
                    name="role"
                    // handleChange={handleFormChange}
                    //handleBlur={handleBlur}
                    label="Role"
                    items={selectRole}
                  />
                </Grid> */}
              <Grid item xs={12} sm={6} md={6}>
                <SimpleDatePicker
                  label={"D.O.B"}
                  value={values.DOB}
                  onChange={(date) => {
                    setValues((prevState) => ({
                      ...prevState,
                      DOB: date,
                    }));
                  }}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("DOB")
                  }
                />
              </Grid>
            </Grid>
            <Grid container rowSpacing={2} columnSpacing={4} mt={4}>
              <Grid item xs={12} sm={12} md={12}>
                <Typography
                  sx={{
                    color: "#202020",
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                >
                  ADDRESS INFORMATION
                </Typography>
              </Grid>
              <Grid item xs={12} sm={12} md={12}>
                <CustomTextInput
                  label={"Current Address "}
                  name="address.currentAdd"
                  placeholder={"House.no./Flat.no/Bulding Name"}
                  value={values.address.currentAdd}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("currentAdd")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12}>
                <CustomTextInput
                  label={"Permanent Address"}
                  name="address.permAdd"
                  placeholder={"Address Line2"}
                  value={values.address.permAdd}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("permAdd")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"City"}
                  name="address.city"
                  placeholder={"City"}
                  value={values.address.city}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("city")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Country"}
                  name="address.country"
                  placeholder={"Country"}
                  value={values.address.country}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("country")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Postal Code"}
                  name="address.postCode"
                  placeholder={"Postal Code"}
                  value={values.address.postCode}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("postCode")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomFileInput
                  label={"Address Proof"}
                  file="addressProof"
                  onChange={(e) => {
                    setAddressProof(e.target.files);
                  }}
                  disabled={
                    user?.isFilled &&
                    !user?.isEditable?.includes("addressProof")
                  }
                />
              </Grid>
            </Grid>
            <Grid container rowSpacing={2} columnSpacing={4} mt={4}>
              <Grid item xs={12} sm={12} md={12}>
                <Typography
                  sx={{
                    color: "#202020",
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                >
                  BANK INFORMATION
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Bank Name"}
                  name="bankDetails.bankName"
                  placeholder={"Enter Bank Name"}
                  value={values.bankDetails.bankName}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("bankName")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Name on Bank Account"}
                  name="bankDetails.nameOnBank"
                  placeholder={"Enter Name on Bank Account"}
                  value={values.bankDetails.nameOnBank}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("nameOnBank")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Account Number"}
                  placeholder={"Account Number"}
                  name="bankDetails.accountNumber"
                  value={values.bankDetails.accountNumber}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled &&
                    !user?.isEditable?.includes("accountNumber")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Sort Code"}
                  placeholder={"Sort Code"}
                  name="bankDetails.sortCode"
                  value={values.bankDetails.sortCode}
                  onChange={handleChange}
                  disabled={
                    user?.isFilled && !user?.isEditable?.includes("sortCode")
                  }
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12}>
                <CustomFileInput
                  label={"Bank Statement"}
                  file="bankStatements"
                  onChange={(e) => {
                    setBankStatements(e.target.files);
                  }}
                  disabled={
                    user?.isFilled &&
                    !user?.isEditable?.includes("bankStatements")
                  }
                />
              </Grid>
            </Grid>
            <Box sx={{ textAlign: "right" }}>
              <CustomBottom
                style={{
                  marginTop: "2rem",
                  width: "25%",
                  "@media(max-width: 900px)": {
                    width: "40%",
                    "@media(max-width: 600px)": {
                      justifyContent: "center",
                      width: "100%",
                    },
                  },
                }}
                type={handleSubmit}
                loading={loading}
              >
                Next
              </CustomBottom>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};
