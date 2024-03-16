import React, { useState } from "react";
import { Box, Grid, useScrollTrigger } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import DetailsHeader from "../../../components/HrManagements/DetailsHeader";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import fileImage from "../../../assets/fileImage.svg";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import CustomTextInput from "../../../components/HrManagements/CustomInput";

export const LeaveDetails = () => {
  const [open, setOpen] = useState({
    openApproved: false,
    openRejected: false,
  });

  const handleToggle = (type) => {
    setOpen((prevState) => ({
      ...prevState,
      [type]: !prevState[type],
    }));
  };

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <BackBox />
        <CustomBox style={{ border: "1px solid #463812" }}>
          <CommonHeader title={"Leave Details"}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <CustomBottom
                onClick={() => handleToggle("openApproved")}
                style={{ padding: "0px 15px" }}
              >
                Approve
              </CustomBottom>
              <CustomBottom
                onClick={() => handleToggle("openRejected")}
                hoverColor={{ background: "none", color: "#FFC857" }}
                style={{
                  border: "1.5px solid #FFC857",
                  boxShadow: "none",
                  padding: "0px 15px",
                  background: "none",
                  color: "#FFC857",
                }}
              >
                Reject
              </CustomBottom>
            </Box>
          </CommonHeader>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Personal Details"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Name"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Heena"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Role"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Admin "} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Mobile Number"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"+44 447384232"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Email Address"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Heena@34gmail.com"} />
            </Grid>
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Leave Details"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Reason"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"1 Charter Way"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Total Days"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Liskeared"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Start Date"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Devon"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"End Date"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"16/3/2024"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Remarks"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"PI24 4HX"} />
            </Grid>
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Leave Supported Documents"} />
            </Grid>
            <Grid item xs={4} md={4}>
              <DetailsSubTitle title={"Attachments"} />
            </Grid>
            <Grid item xs={8} md={8}>
              <DetailsSubTitleName>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <img
                    src={fileImage}
                    alt=""
                    style={{ width: 35, height: 35 }}
                  ></img>
                  <img
                    src={fileImage}
                    alt=""
                    style={{ width: 35, height: 35 }}
                  ></img>
                  <img
                    src={fileImage}
                    alt=""
                    style={{ width: 35, height: 35 }}
                  ></img>
                  <img
                    src={fileImage}
                    alt=""
                    style={{ width: 35, height: 35 }}
                  ></img>
                </Box>
              </DetailsSubTitleName>
            </Grid>
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Respondent Details"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Name"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Manager01"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Role"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={"Manager"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Remarks"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={
                  "it is a long established fact that a reader will be distrated by the readable content of a page when looking at its Layouts"
                }
              />
            </Grid>
          </Grid>
        </CustomBox>
      </Box>
      <ConfirmDialog open={open.openApproved}>
        <CommonHeader title={"Leave Application Approved"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleToggle("openApproved")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>

        <CustomTextInput
          labelStyle={{ marginTop: "2rem" }}
          label={"Remarks"}
          placeholder={"Type Here....."}
          multiline={2}
          rows={3}
        />
        <CustomBottom style={{ marginTop: "2rem", width: "25%" }}>
          Submit
        </CustomBottom>
      </ConfirmDialog>
      <ConfirmDialog open={open.openRejected}>
        <CommonHeader title={"Leave Application Rejected"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleToggle("openRejected")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>

        <CustomTextInput
          labelStyle={{ marginTop: "2rem" }}
          label={"Remarks"}
          placeholder={"Type Here....."}
          multiline={2}
          rows={3}
        />
        <CustomBottom style={{ marginTop: "2rem", width: "25%" }}>
          Submit
        </CustomBottom>
      </ConfirmDialog>
    </>
  );
};
