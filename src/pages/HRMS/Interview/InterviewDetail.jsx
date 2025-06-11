import React, { useCallback, useEffect, useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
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
import { interviewStatus, qualification } from "../../../utils/menuItems";
import { useFormik } from "formik";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate, formatTime } from "../../../utils/commonMethods";
import { toast } from "react-toastify";
import ImageReviewIcon from "../../../../src/ImageReviewIcon.svg";
import BasicDialog from "../../../components/BasicDialog";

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
  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Box
          sx={{
            backgroundColor: "#FFC857",
            width: "50px",
            height: "50px",
            alignItem: "center",
            textAlign: "center",
            borderRadius: "50%",
            padding: "7px 7px",
          }}
        >
          <div
            className="QontoStepIcon-circle"
            style={{ backgroundColor: "red" }}
          >
            {step}
          </div>
          <DoneIcon style={{ color: "#FFFFFF", fontSize: "2rem" }} />
        </Box>
      ) : (
        <Box
          sx={{
            backgroundColor: "#8F9BB3",
            width: "50px",
            height: "50px",
            alignItem: "center",
            textAlign: "center",
            borderRadius: "50%",
            padding: "7px 7px",
          }}
        >
          <div className="QontoStepIcon-circle">{step}</div>
          <DoneIcon style={{ color: "#FFFFFF", fontSize: "2rem" }} />
        </Box>
      )}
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
        sx={{
          flexWrap: "wrap",
          justifyContent: "center",
          rowGap: "2rem",
          columnGap: "1rem",
          "& .MuiStep-root": {
            flexBasis: {
              xs: "100%", // full-width on mobile
              sm: "45%", // two steps per row
              md: "30%", // three per row
              lg: "22%", // four per row
              xl: "18%", // more on large screens
            },
          },
        }}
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

  useEffect(() => {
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
              (status) =>
                status.value.toLowerCase() === item.stage.toLowerCase()
            )?.label || item.stage
          );
        });

        setStepperSteps(stepsFromProgress);
        setCurrentSteps(stepsFromProgress.length - 1);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getData();
  }, [id]);

  const { values, handleChange, handleSubmit, resetForm, refetch } = useFormik({
    initialValues: {
      newStatus: "",
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const { data } = await API_AXIOS.post(
          `${Apis.statusChangeInterviewByIds}?candidateId=${id}`,
          { newStatus: values.newStatus }
        );
        toast.success(data?.message || "Status changes successfully");
        setOpenChangeStatus(false);
        resetForm();
        refetch();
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
                value={interviewDetails?.data?.referredBy?.name || ""}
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
                <DetailsHeader heading={"Supported Documents"} />
              </Grid>
              <Grid item xs={4} md={3}>
                <DetailsSubTitle title={"Attachments"} />
              </Grid>
              <Grid item xs={8} md={9}>
                <DetailsSubTitleName>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <img
                      src={ImageReviewIcon}
                      alt="imagereview"
                      style={{
                        height: 30,
                        width: 30,
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        handleReviewOpen(
                          interviewDetails?.data?.cv?.beforeInterview
                        )
                      }
                    />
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
        <CustomSelect
          value={values.newStatus}
          placeholder={"Select"}
          name="newStatus"
          handleChange={handleChange}
          label="Select Status"
          items={interviewStatus}
        />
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
