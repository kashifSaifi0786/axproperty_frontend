import React from "react";
import { Grid, Typography } from "@mui/material";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import CustomSelect from "../../../components/HrManagements/CustomSelect";

const UserIdProof = () => {

    const visaOption = [
        {
            visa: "visa"
        }
    ]
  return (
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
          name="name"
          placeholder={"Passport Number"}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <SimpleDatePicker
          label={"Date of Joining"}
          //value={joiningDate}
          // onChange={(newValue) =>
          //   setFieldValue("joiningDate", newValue)
          // }
        />
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <SimpleDatePicker label={"Expiry Date"} />
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <CustomSelect
          // value={visaType}
          name="relation"
          // handleChange={handleFormChange}
          label="Visa Type"
          items={visaOption}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <SimpleDatePicker label={"Visa Expiry Date"} />
      </Grid>
    </Grid>
  );
};

export default UserIdProof;
