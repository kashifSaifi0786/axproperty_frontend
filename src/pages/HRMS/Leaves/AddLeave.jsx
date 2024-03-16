import React, { useState } from "react";
import { Box, Grid } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { useNavigate } from "react-router-dom";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import CustomDatePickerInput from "../../../components/HrManagements/CustomDatePickerInput";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";

export const AddLeave = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState({});

  const handleChange = (event) => {
    setRole(event.target.value);
  };

  const handleBack = () => {
    navigate("/HrManagement/leaves");
  };

  const handleSubmit = ()=>{
    navigate("/HrManagement/leaveDetails")
  }

  const selectRole = [{ role1: "role1" }, { role2: "role2" }];

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <CustomBox style={{border: "1px solid #463812"}}>
        <CommonHeader title={"Leave Application"} />
        <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"Fisrt Name"} placeholder={"Frist Name"} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput label={"Last Name"} placeholder={"Last Name"} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomSelect
              value={role}
              handleChange={handleChange}
              label="Select role"
              items={selectRole}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
               <CustomTextInput
                 label={"Reason For leave"}
                 rows={3}
                 multiline={true}
                 placeholder={"Type Here..."}

                />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomSelect
              value={role}
              handleChange={handleChange}
              label="Select Total Days of Leave"
              items={selectRole}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
              <SimpleDatePicker label={"Start Date"}/>
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
              <SimpleDatePicker label={"End Date"}/>
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <CustomFileInput/>
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
             <CustomTextInput 
             label={"Special Remarks"}
              placeholder={"Type Here..."}
              rows={4}
              multiline={true}

             />

          </Grid>
        </Grid>
        <CustomBottom style={{marginTop: "2rem", width: "20%"}} onClick={handleSubmit}>Submit</CustomBottom>
      </CustomBox>
    </Box>
  );
};
