import React, { useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";

const EmergencyContact = () => {
  const [relation, setRelation] = useState("");
  const relationOption = [
    {
      relation: "relation",
    },
  ];
  return (
    <Box>
      <Grid container rowSpacing={4} columnSpacing={4} mt={4}>
        <Grid item xs={12} sm={12} md={12}>
          <Typography
            sx={{
              color: "#202020",
              fontSize: "20px",
              fontWeight: "600",
            }}
          >
            EMERGENCY CONTACT
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomTextInput label={"Name"} name="name" placeholder={"Name"} />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomTextInput
            label={"Mobile Number"}
            name="name"
            placeholder={"Mobile Number"}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <CustomSelect
            value={relation}
            name="relation"
            // handleChange={handleFormChange}
            label="Relation"
            items={relationOption}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmergencyContact;
