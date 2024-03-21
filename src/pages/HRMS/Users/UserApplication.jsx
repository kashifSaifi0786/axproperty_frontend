import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";

export const UserApplication = () => {
  const selectRole = [{ role1: "role1" }, { role2: "role2" }];
  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <CustomBox>
        <CommonHeader title={"User Application"} />
        <Grid container rowSpacing={2} columnSpacing={4} mt={2}>
          <Grid item xs={12} sm={12} md={12}>
            <Typography
              sx={{ color: "#202020", fontSize: "20px", fontWeight: "600" }}
            >
              PERSONAL INFORMATION
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"First Name"} placeholder={"First Name"} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"Last Name"} placeholder={"Last Name"} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Email Address"}
              placeholder={"Email Address"}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomSelect
              //value={formData.srManager}
              name="role"
              // handleChange={handleFormChange}
              //handleBlur={handleBlur}
              label="Role"
              items={selectRole}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={4}>
          <Grid item xs={12} sm={12} md={12}>
            <Typography
              sx={{ color: "#202020", fontSize: "20px", fontWeight: "600" }}
            >
              ADDRESS INFORMATION
            </Typography>
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <CustomTextInput
              label={"House.no./Flat.no/Bulding Name"}
              placeholder={"House.no./Flat.no/Bulding Name"}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <CustomTextInput
              label={"Address Line2"}
              placeholder={"Address Line2"}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"City"} placeholder={"City"} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"Country"} placeholder={"Country"} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Postal Code"}
              placeholder={"Postal Code"}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomFileInput label={"Address Proof"} file="file" />
          </Grid>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={4}>
          <Grid item xs={12} sm={12} md={12}>
            <Typography
              sx={{ color: "#202020", fontSize: "20px", fontWeight: "600" }}
            >
              BANK INFORMATION
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Bank Name"}
              placeholder={"Enter Bank Name"}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Name on Bank Account"}
              placeholder={"Enter Name on Bank Account"}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Account Number"}
              placeholder={"Account Number"}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"Sort Code"} placeholder={"Sort Code"} />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <CustomFileInput label={"Bank Statement"} file="file" />
          </Grid>
        </Grid>
        <CustomBottom style={{ marginTop: "2rem", width: "20%" }}>
          Submit
        </CustomBottom>
      </CustomBox>
    </Box>
  );
};
