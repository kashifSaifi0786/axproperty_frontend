import React, { useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { useSelector } from "react-redux";

export const AttendenceDetails = () => {
  const [open, setOpen] = useState(false);
  const { auth } = useSelector((state) => state.auth);
  const [selectedValue, setSelectedValue] = useState("status");
  //const [status, setStatus] = useState([{option1: "option1"}]);

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const status = [
    { value: "status1", label: "status1" },
    { value: "status2", label: "status2" },
    { value: "status3", label: "status3" },
  ];

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <CustomBox style={{ padding: 5, borderColor: "#463812"
 }}>
        <CommonHeader title={"Details"}>
          <CustomBottom onClick={handleOpen} style={{ width: "18%"
          
          }}>
            Update Status
          </CustomBottom>
        </CommonHeader>
        <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Status"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            {/* <DetailsSubTitleName name={"Present"} /> */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                color: "#000000",
                alignItems: "center",
              }}
            >
              <Typography sx={{ fontWeight: "600", fontSize: "16px" }}>
                :
              </Typography>
              <Box sx={{display: "flex"}}>
                <Typography
                  sx={{
                    fontWeight: "700",
                    fontSize: "15px",
                    color: "#4ABC04",
                    "@media(max-width: 600px)": {
                      fontSize: "10px",
                    },
                  }}
                >
                  Present
                </Typography>
                <Typography  sx={{
                    fontWeight: "700",
                    fontSize: "15px",
                    color: "#000000",
                    "@media(max-width: 600px)": {
                      fontSize: "10px",
                    },
                  }}>(In Office)</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Date"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"01/02/2024"} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-In"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"Punched-In"} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-in Type"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"Remote"} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-Out"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"Punched-Out"} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-Out Type"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"In Office"} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Remarks"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"In Meeting"} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Meeting Location"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"It is a long  establishd fa..."} />
          </Grid>
          <Grid item xs={6} sm={6} md={4}>
            <DetailsSubTitle title={"Meetign Time"} />
          </Grid>
          <Grid item xs={6} sm={6} md={8}>
            <DetailsSubTitleName name={"9:30 AM"} />
          </Grid>
        </Grid>
      </CustomBox>
      <ConfirmDialog open={open} sx={{ width: "100%" }}>
        <CommonHeader title={"Update Status"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={handleClose}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <CustomSelect
          labelStyle={{ marginTop: "1rem" }}
          value={selectedValue}
          handleChange={handleChange}
          label="Select Status"
          items={status}
        />
        <CustomTextInput
          labelStyle={{ marginTop: "2rem" }}
          label={"Remarks"}
          placeholder={"Type Here....."}
          multiline={2}
          rows={3}
        />
        <CustomBottom style={{ marginTop: "2rem", width: "25%", "@media(max-width: 600px)":{
              width: "100%"
          }  }}>
          Update
        </CustomBottom>
      </ConfirmDialog>
    </Box>
  );
};
