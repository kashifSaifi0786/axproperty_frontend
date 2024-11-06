import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { Map, WhatsApp } from "@mui/icons-material";
import { meetingStatus, userTypes } from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import Reschedule from "../../components/Meeting/Reschedule";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Conduct from "../../components/Meeting/Conduct";
import dayjs from "dayjs";
import OtpVerify from "../../components/Meeting/OtpVerify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useGetProjectDetailsByIdQuery } from "../../store/services/projectDetails";

const PaymentDetails = () => {
  const { id } = useParams();
  console.log("DetailPage", id);
  const [openConduct, setOpenConduct] = useState(false);
  const [followUpId, setFollowUpId] = useState("");
  const [token, setToken] = useState("");
  const todayDate = dayjs(Date.now()).format("DD/MM/YYYY");
  const [openreschedule, setRescheduleopen] = useState(false);
  const [openOtpVerify, setOpenOtpVerify] = useState(false);
  // const { meetings } = useSelector((state) => state.meetings);
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const { data: project } = useGetProjectDetailsByIdQuery(id);

  console.log("projectDetails", project);
  const meeting = {};
  // console.log("data", data);

  const rescheduleopen = () => {
    setRescheduleopen(true);
  };

  const rescheduleClose = () => {
    setRescheduleopen(false);
  };

  const handleConductOpen = (token) => {
    setOpenConduct(true);
    setToken(token);

    //remove this code when otp service is regain
    setFollowUpId(token);
  };

  const handleConductClose = () => {
    setOpenConduct(false);
    setFollowUpId("");
  };

  const handleOtpVerifyOpen = async (_id) => {
    try {
      await API_AXIOS.post(`${Apis.meetingOtpGenerate}/${id}`);
      setFollowUpId(_id);
      setOpenOtpVerify(true);
    } catch (err) {
      console.log("err", err);
    }
  };
  const handleOtpVerifyClose = () => {
    setOpenOtpVerify(false);
  };

  return (
    <Box>
      <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.5rem", md: "2.1rem" },
            }}
          >
            Project
            <Breadcrumbs />
          </Box>
          {/* {auth?._id === meeting?.createdBy?._id ? ( */}
          <Link to={`/bookings/addBooking?type=meeting&id=${meeting?._id}`}>
            <Button
              variant="contained"
              sx={{
                bgcolor: "#BFBFBF",
                color: "black",
                fontWeight: "bold",
                "&:hover": { bgcolor: "#BFBFBF" },
                "@media(max-width: 600px)": {
                  width: "118px",
                  height: "40px",
                  padding: "3px",
                  fontSize: "11px",
                },
              }}
            >
              Edit Team
            </Button>
          </Link>
          {/* ) : null} */}
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Project Details
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Project Name
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{project?.data?.projectName}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Creation Date
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{project?.data?.createdAt}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Total Leads
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{project?.data?.totalLeads}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Leads from Facebook
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{"N/A"}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Leads from Instagram
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{"N/A"}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Leads from Twitter
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{"N/A"}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Leads from SnapChat
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{"N/A"}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Sr.Manager
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :{" "}
            <Box>
              {`${project?.data?.srManager?.name || ""} ${
                project?.data?.srManager?.lastName || ""
              }`}
            </Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Team Members
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :{" "}
            <Box>
              {project?.data?.members
                ?.map(
                  (member) => `${member.name || ""} ${member.lastName || ""}`
                )
                .filter(Boolean)
                .join(", ")}
            </Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Total Members
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{project?.data?.totalMembers}</Box>
          </Grid>

          {/**************RescheduleOpen*****************/}
          <BasicDialog open={openreschedule} handleClose={rescheduleClose}>
            <Reschedule
              id={id}
              handleClose={rescheduleClose}
              title="Resechedule Meeting"
            />
          </BasicDialog>

          {/***************** Conduct popup *****************/}
          <BasicDialog open={openConduct} handleClose={handleConductClose}>
            <Conduct
              id={id}
              followUpId={followUpId}
              token={token}
              handleClose={handleConductClose}
            />
          </BasicDialog>

          {/* ************** Otp Verify *************/}
          <BasicDialog open={openOtpVerify} handleClose={handleOtpVerifyClose}>
            <OtpVerify
              id={id}
              handleClose={handleOtpVerifyClose}
              handleOpenConduct={handleConductOpen}
              handleConductClose={handleConductClose}
            />
          </BasicDialog>
        </Grid>
      </Box>
    </Box>
  );
};

export default PaymentDetails;
