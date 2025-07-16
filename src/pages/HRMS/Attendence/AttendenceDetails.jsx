import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import { useSelector } from "react-redux";
import { API_AXIOS } from "../../../http/interceptor";
import { useParams } from "react-router-dom";
import Apis from "../../../utils/apis";
import {
  HrmsStatusObj,
  isAdmin,
  isAdminSrmanager,
  userTypes,
} from "../../../utils/menuItems";
import { checkPermission, formatDate } from "../../../utils/commonMethods";
import { formatTime } from "../../../utils/commonMethods";
import AttUpdateStatus from "../../../components/HrManagements/AttUpdateStatus";
import { statusColor } from "../../../utils/menuItems";
import { punchType } from "../../../utils/menuItems";
import { useUserPermission } from "../../../hooks/user";

const AttendenceDetails = () => {
  const [open, setOpen] = useState(false);
  const { id } = useParams();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  const [attendaceDetails, setAttendanceDetails] = useState();
  let issueDetails = attendaceDetails?.issueDetails || {};

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleBack = () => {
    window.history.back();
  };

  useEffect(() => {
    const getAttDetails = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.getAttDetails}/${id}`);
        setAttendanceDetails(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getAttDetails();
  }, [id]);

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <CustomBox
        style={{
          padding: 5,
          borderColor: "#463812",
          "@media(max-width: 600px)": {
            padding: "16px",
          },
        }}
      >
        <CommonHeader title={"Attendance Details"}>
          {checkPermission(
            perm,
            "HRMS",
            "changeAttendanceStatus",
            auth?.role
          ) && (
            <CustomBottom onClick={handleOpen} style={{ width: "18%" }}>
              Update Attendance
            </CustomBottom>
          )}
        </CommonHeader>
        <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Status"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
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
              <Box sx={{ display: "flex" }}>
                <Typography
                  sx={{
                    fontWeight: "700",
                    fontSize: "15px",
                    color: statusColor[attendaceDetails?.status],
                    "@media(max-width: 600px)": {
                      fontSize: "13px",
                    },
                  }}
                >
                  {HrmsStatusObj[attendaceDetails?.status]}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "700",
                    fontSize: "15px",

                    color: "#000000",
                    "@media(max-width: 600px)": {
                      fontSize: "13px",
                    },
                  }}
                >
                  {/* (In-office) */}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Date"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName
              name={formatDate(attendaceDetails?.createdAt || "")}
            />
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Name"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName name={attendaceDetails?.name || "NA"} />
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Role"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName
              name={userTypes[attendaceDetails?.role] || "NA"}
            />
          </Grid>

          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-In"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName
              name={
                attendaceDetails?.punchedIn
                  ? formatTime(attendaceDetails?.punchedIn)
                  : "NA"
              }
            />
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-in Type"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName
              name={punchType[attendaceDetails?.punchedInType] || "NA"}
            />
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-Out"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName
              name={
                attendaceDetails?.punchedOut
                  ? formatTime(attendaceDetails?.punchedOut)
                  : "NA"
              }
            />
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Punch-Out Type"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName
              name={punchType[attendaceDetails?.punchedOutType] || "NA"}
            />
          </Grid>
          <Grid item xs={5} sm={6} md={4}>
            <DetailsSubTitle title={"Remarks"} />
          </Grid>
          <Grid item xs={7} sm={6} md={8}>
            <DetailsSubTitleName name={attendaceDetails?.remarks || "NA"} />
          </Grid>
          {isAdminSrmanager.includes(auth?.role) && issueDetails?.oldStatus && (
            <>
              <Grid item xs={5} sm={6} md={4}>
                <DetailsSubTitle title={"Old Status"} />
              </Grid>
              <Grid item xs={7} sm={6} md={8}>
                <DetailsSubTitleName
                  name={HrmsStatusObj[issueDetails?.oldStatus] || "NA"}
                />
              </Grid>
            </>
          )}
          {isAdminSrmanager.includes(auth?.role) && issueDetails?.name && (
            <>
              <Grid item xs={5} sm={6} md={4}>
                <DetailsSubTitle title={"Status Updating User"} />
              </Grid>
              <Grid item xs={7} sm={6} md={8}>
                <DetailsSubTitleName name={issueDetails?.name || "NA"} />
              </Grid>
            </>
          )}
          {attendaceDetails?.punchInMeetingLocation && (
            <>
              <Grid item xs={5} sm={6} md={4}>
                <DetailsSubTitle title={"Punch In Meeting Location"} />
              </Grid>
              <Grid item xs={7} sm={6} md={8}>
                <DetailsSubTitleName
                  name={attendaceDetails?.punchInMeetingLocation}
                />
              </Grid>
            </>
          )}
          {attendaceDetails?.punchInMeetingTime && (
            <>
              <Grid item xs={5} sm={6} md={4}>
                <DetailsSubTitle title={"Punch In Meetign Time"} />
              </Grid>
              <Grid item xs={7} sm={6} md={8}>
                <DetailsSubTitleName
                  name={`${formatTime(
                    attendaceDetails?.punchInMeetingTime
                  )}, ${formatDate(attendaceDetails?.punchInMeetingTime)}`}
                />
              </Grid>
            </>
          )}
          {attendaceDetails?.punchOutMeetingLocation && (
            <>
              <Grid item xs={5} sm={6} md={4}>
                <DetailsSubTitle title={"Punch Out Meeting Location"} />
              </Grid>
              <Grid item xs={7} sm={6} md={8}>
                <DetailsSubTitleName
                  name={attendaceDetails?.punchOutMeetingLocation}
                />
              </Grid>
            </>
          )}
          {attendaceDetails?.punchOutMeetingTime && (
            <>
              <Grid item xs={5} sm={6} md={4}>
                <DetailsSubTitle title={"Punch Out Meetign Time"} />
              </Grid>
              <Grid item xs={7} sm={6} md={8}>
                <DetailsSubTitleName
                  name={`${formatTime(
                    attendaceDetails?.punchOutMeetingTime
                  )}, ${formatDate(attendaceDetails?.punchOutMeetingTime)}`}
                />
              </Grid>
            </>
          )}
        </Grid>
      </CustomBox>
      <ConfirmDialog
        open={open}
        handleClose={handleClose}
        sx={{ width: "100%" }}
      >
        <CommonHeader title={"Update Status"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={handleClose}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <AttUpdateStatus
          attStatus={attendaceDetails?.status}
          createdAt={attendaceDetails?.createdAt}
          punchInState={attendaceDetails?.punchedIn}
          punchOutState={attendaceDetails?.punchedOut}
        />
      </ConfirmDialog>
    </Box>
  );
};

export default AttendenceDetails;
