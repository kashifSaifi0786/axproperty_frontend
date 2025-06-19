import React, { useCallback, useEffect, useState } from "react";
import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Stepper, Step, StepLabel } from "@mui/material";
import { styled } from "@mui/material/styles";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import DoneIcon from "@mui/icons-material/Done";
import { useSelector } from "react-redux";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import LeaveItem from "../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import DetailsHeader from "../../../components/HrManagements/DetailsHeader";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import fileImage from "../../../assets/fileImage.svg";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import {
  designation,
  interviewChangeStatus,
  interviewStatus,
  qualification,
} from "../../../utils/menuItems";
import { useFormik } from "formik";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate, formatTime } from "../../../utils/commonMethods";
import { toast } from "react-toastify";
import ImageReviewIcon from "../../../../src/ImageReviewIcon.svg";
import BasicDialog from "../../../components/BasicDialog";
import { InterviewStatusSchema } from "../../../utils/validation";

/*Stepper Start */
const steps = [
  "CANDIDATE DETAILS",
  "INTERVIEW SCHEDULE",
  "POST INTERVIEW PROCESS",
  "SELECTED",
];
const ColorStepConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 13,
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: "#FFC857",
    zIndex: 1,
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: "#FFC857",
    zIndex: 1,
  },
  [`.${stepConnectorClasses.line}`]: {
    height: 5,
    border: 0,
    backgroundColor: "#D9D9D9",
    padding: "3px 0px",
    borderRadius: 10,
  },
}));

const QontoStepIconRoot = styled("div")(({ theme, ownerState }) => ({
  color: ownerState.active
    ? "green"
    : theme.palette.mode === "dark"
    ? theme.palette.divider[700]
    : "red",
  display: "flex",
  height: 30,
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1,
}));

function QontoStepIcon(props) {
  const { active, completed, className, step } = props;
  const isHighlighted = active || completed;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      <Box
        sx={{
          backgroundColor: isHighlighted ? "#FFC857" : "#8F9BB3",
          width: "50px",
          height: "50px",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          flexDirection: "column",
          textAlign: "center",
          borderRadius: "50%",
          padding: "7px",
        }}
      >
        <div
          className="QontoStepIcon-circle"
          style={{
            fontWeight: "bold",
            marginBottom: 2,
          }}
        >
          {step}
        </div>
        <DoneIcon style={{ color: "#FFFFFF", fontSize: "2rem" }} />
      </Box>
    </QontoStepIconRoot>
  );
}

export const HorizontalStepper = ({ activeStep, steps = [] }) => {
  return (
    <Box
      sx={{
        width: "100%",
        marginTop: "2rem",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Stepper
        activeStep={activeStep}
        alternativeLabel
        connector={<ColorStepConnector />}
      >
        {steps.map((label, index) => (
          <Step key={index} completed={index < activeStep}>
            <StepLabel
              StepIconComponent={(props) => <QontoStepIcon {...props} />}
              sx={{
                "& .MuiStepLabel-label": {
                  color: "#202020",
                  fontSize: "16px",
                  fontWeight: "500",
                  textAlign: "center",
                  "@media(max-width:600px)": {
                    fontSize: "14px",
                  },
                },
              }}
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

const InterviewDetail = () => {
  const [searchParams] = useSearchParams();
  // const id = searchParams.get("id");
  const { id } = useParams();
  const [currentStep, setCurrentSteps] = useState(0);
  const { auth } = useSelector((state) => state.auth);
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");
  const [openChangeStatus, setOpenChangeStatus] = useState(false);
  const [interviewDetails, setInterviewDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [stepperSteps, setStepperSteps] = useState([]);

  const handleBack = () => {
    window.history.back();
  };

  const handleReviewClose = useCallback(() => {
    setOpenImage(false);
    setUrl("");
  }, []);

  const handleReviewOpen = useCallback((url) => {
    setUrl(url);
    setOpenImage(true);
  }, []);

  const getData = async () => {
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.getHrmsInterviewDetails}/${id}`
      );
      setInterviewDetails(data);
      const progress = data?.data?.progress || [];

      // Map stage to readable label using interviewStatus or fallback to stage itself
      const stepsFromProgress = progress.map((item) => {
        return (
          interviewStatus.find(
            (status) => status.value.toLowerCase() === item.stage.toLowerCase()
          )?.label || item.stage
        );
      });

      setStepperSteps(stepsFromProgress);
      setCurrentSteps(stepsFromProgress.length - 1);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    getData();
  }, [id]);

  const {
    values,
    handleChange,
    handleSubmit,
    resetForm,
    refetch,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      newStatus: "",
      remarks: "",
    },
    validationSchema: InterviewStatusSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const { data } = await API_AXIOS.post(
          `${Apis.statusChangeInterviewByIds}?candidateId=${id}`,
          { newStatus: values?.newStatus, remarks: values?.remarks }
        );
        toast.success(data?.message || "Status changes successfully");
        setOpenChangeStatus(false);
        resetForm();
        // refetch();
        await getData();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
        console.error("Error changing status:", error);
      } finally {
        setLoading(false);
      }
    },
  });

  const statusValue = interviewDetails?.data?.interview?.status || "";

  const matchedLabel =
    interviewStatus.find((item) => item.value === statusValue)?.label || "";

  const statusQualification = interviewDetails?.data?.qualification || "";

  const matchQualification =
    qualification.find((item) => item.value === statusQualification)?.label ||
    "";

  const statusDesign = interviewDetails?.data?.offer?.designation || "";

  const matchedDesination =
    designation.find((item) => item.value === statusDesign)?.label || "";

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        {/* {Back Botton} */}
        <BackBox onClick={handleBack} />
        <Box>
          <CustomBox style={{ border: "1px solid #463812" }}>
            <HorizontalStepper activeStep={currentStep} steps={stepperSteps} />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "3rem",
                marginBottom: "2rem",
              }}
            >
              <CommonHeader title={"Candidate Details"} />
              <CustomBottom
                style={{ width: "15%" }}
                onClick={() => setOpenChangeStatus(true)}
              >
                Change Status
              </CustomBottom>
            </Box>
            {/* <Typography
            sx={{ fontSize: 16, mb: 1, fontWeight: 600, color: "#D89E27" }}
          >
            Personal Details
          </Typography> */}
            <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
              <Grid item xs={12} md={12}>
                <DetailsHeader heading={"Personal Details"} />
              </Grid>
              <LeaveItem
                lable={"Name"}
                value={interviewDetails?.data?.name || ""}
              />
              <LeaveItem
                lable={"Mobile Number"}
                value={interviewDetails?.data?.mobile || ""}
              />
              <LeaveItem
                lable={"Email Address"}
                value={interviewDetails?.data?.email || ""}
              />
              <LeaveItem lable={"Qualification"} value={matchQualification} />
              <LeaveItem
                lable={"Real Estate Experience"}
                value={interviewDetails?.data?.realEstateExperience || ""}
              />
              <LeaveItem
                lable={"Referred By"}
                value={`${interviewDetails?.data?.referredBy?.name || ""} ${
                  interviewDetails?.data?.referredBy?.lastName || ""
                }`}
              />
              <LeaveItem lable={"Status"} value={matchedLabel} />
              <LeaveItem
                lable={"Date & Time"}
                value={`${formatDate(
                  interviewDetails?.data?.interview?.interviewDatetime
                )} ${formatTime(
                  interviewDetails?.data?.interview?.interviewDatetime
                )}`}
              />
            </Grid>
            <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
              <Grid item xs={12} md={12}>
                <DetailsHeader heading={"Offer Details"} />
              </Grid>
              {interviewDetails?.data?.offer?.designation && (
                <LeaveItem lable={"Designation"} value={matchedDesination} />
              )}
              {interviewDetails?.data?.offer?.pnl?.name && (
                <LeaveItem
                  lable={"PnL"}
                  value={`${interviewDetails?.data?.offer?.pnl?.name || ""} ${
                    interviewDetails?.data?.offer?.pnl?.lastName || ""
                  }`}
                />
              )}
              {interviewDetails?.data?.offer?.reportingManager?.name && (
                <LeaveItem
                  lable={"Reporting Manager"}
                  value={`
                    ${
                      interviewDetails?.data?.offer?.reportingManager?.name ||
                      ""
                    } ${
                    interviewDetails?.data?.offer?.reportingManager?.lastName ||
                    ""
                  }`}
                />
              )}
              {interviewDetails?.data?.offer?.offerAccepted && (
                <LeaveItem
                  lable={"Offer Accepted"}
                  value={
                    interviewDetails?.data?.offer?.offerAccepted === true
                      ? "Yes"
                      : interviewDetails?.data?.offer?.offerAccepted === false
                      ? "No"
                      : ""
                  }
                />
              )}
              {interviewDetails?.data?.offer?.salaryOffered && (
                <LeaveItem
                  lable={"Salary"}
                  value={interviewDetails?.data?.offer?.salaryOffered || ""}
                />
              )}
              {interviewDetails?.data?.offer?.joiningDate && (
                <LeaveItem
                  lable={"Joining Date"}
                  value={`${formatDate(
                    interviewDetails?.data?.offer?.joiningDate
                  )} ${formatTime(interviewDetails?.data?.offer?.joiningDate)}`}
                />
              )}
            </Grid>

            <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
              <Grid item xs={12} md={12}>
                <DetailsHeader heading={"Supported Documents"} />
              </Grid>
              <Grid item xs={4} md={4}>
                <DetailsSubTitle title={"Attachments"} />
              </Grid>
              <Grid item xs={8} md={8}>
                <DetailsSubTitleName>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    {interviewDetails?.data?.cv?.beforeInterview && (
                      <img
                        src={ImageReviewIcon}
                        alt="beforeInterview"
                        style={{ height: 30, width: 30, cursor: "pointer" }}
                        onClick={() =>
                          handleReviewOpen(
                            interviewDetails?.data?.cv?.beforeInterview
                          )
                        }
                      />
                    )}
                    {interviewDetails?.data?.cv?.afterInterview && (
                      <img
                        src={ImageReviewIcon}
                        alt="afterInterview"
                        style={{ height: 30, width: 30, cursor: "pointer" }}
                        onClick={() =>
                          handleReviewOpen(
                            interviewDetails?.data?.cv?.afterInterview
                          )
                        }
                      />
                    )}
                  </Box>
                </DetailsSubTitleName>
              </Grid>
            </Grid>
            {/* Image view Popup start */}

            <BasicDialog
              open={openImage}
              title={"Image Preview"}
              handleClose={handleReviewClose}
            >
              <img src={url} alt="img" style={{ width: 500, height: 500 }} />

              <Link to={url} target="_blank">
                <Button
                  color="custom"
                  variant="contained"
                  size="small"
                  sx={{ display: "block", ml: "auto" }}
                >
                  View
                </Button>
              </Link>
            </BasicDialog>
          </CustomBox>
        </Box>
      </Box>
      <ConfirmDialog
        open={openChangeStatus}
        handleClose={() => setOpenChangeStatus(false)}
      >
        <CommonHeader
          title={"Status Change"}
          style={{ marginBottom: "1.4rem" }}
        >
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => setOpenChangeStatus(false)}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <Grid item xs={12} sm={12} md={12}>
          <CustomSelect
            value={values.newStatus}
            placeholder={"Select"}
            name="newStatus"
            handleChange={handleChange}
            label="Select Status"
            items={interviewChangeStatus}
          />
          {errors.newStatus && touched.newStatus ? (
            <Box sx={{ color: "red" }}>{errors.newStatus}</Box>
          ) : null}
        </Grid>
        <Grid item xs={12} sm={12} md={12}>
          <Typography
            sx={{
              fontSize: 16,
              mt: 1,
              fontWeight: 600,
              color: "#000000",
            }}
          >
            Remarks
          </Typography>
          <TextField
            // label="Remarks"
            name="remarks"
            placeholder="Enter remarks"
            value={values.remarks}
            onChange={handleChange}
            fullWidth
            multiline
            minRows={3}
          />
          {errors.remarks && touched.remarks ? (
            <Box sx={{ color: "red" }}>{errors.remarks}</Box>
          ) : null}
        </Grid>
        <CustomBottom
          style={{
            marginTop: "2rem",
            width: "25%",
            "@media(max-width: 600px)": {
              width: "100%",
            },
          }}
          loading={loading}
          onClick={handleSubmit}
        >
          Submit
        </CustomBottom>
      </ConfirmDialog>
    </>
  );
};

export default InterviewDetail;
