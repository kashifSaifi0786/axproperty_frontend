
import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";
import { Formik } from "formik";
import { useSearchParams } from "react-router-dom";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import { Stepper, Step, StepLabel } from "@mui/material";
import { styled } from "@mui/material/styles";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import DoneIcon from "@mui/icons-material/Done";
import EmergencyContact from "./EmergencyContact";
import UserIdProof from "./UserIdProof";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";

/*Stepper Start */
const steps = ["PERSONAL INFORMATION", "EMERGENCY CONTACT", "ID PROOF"];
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

export const HorizontalStepper = ({ activeStep }) => {
  return (
    <Box sx={{ width: "100%", marginTop: "2.4rem" }}>
      <Stepper
        activeStep={activeStep}
        alternativeLabel
        connector={<ColorStepConnector />}
      >
        {steps.map((label, index) => (
          <Step key={label} completed={index < activeStep}>
            <StepLabel
              StepIconComponent={QontoStepIcon}
              sx={{
                "& .MuiStepLabel-label": {
                  color: "#202020",
                  fontSize: "16px",
                  fontWeight: "600",
                  "@media(max-width: 600px)": {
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

/*Stepper end */

export const UserApplication = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const id = searchParams.get("id");
  const token = searchParams.get("token");
  const [currentStep, setCurrentSteps] = useState(0);
  const name = searchParams.get("name");
  const lastName = searchParams.get("lastName");
  const [bankStatements, setBankStatements] = useState([]);
  const [addressProof, setAddressProof] = useState([]);
  const [user, setUser] = useState({});
  const [values, setValues] = useState({
    name: name || "",
    lastName: lastName || "",
    // email: "",
    address: {
      flat: "",
      city: "",
      country: "",
      postCode: "",
      flatAddress: "",
    },
    bankDetails: {
      nameOnBank: "",
      bankName: "",
      sortCode: "",
      accountNumber: "",
    },
  });

  const nextStep = () => {
    setCurrentSteps(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentSteps(currentStep - 1);
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getHrmsUserDetails}/${id}`
        );
        setUser(data);
        setValues((state) => ({
          name: data?.name || "",
          lastName: data?.lastName || "",
          address: {
            flat: data?.address?.flat || "",
            city: data?.address?.city || "",
            country: data?.address?.country || "",
            postCode: data?.address?.postCode || "",
            flatAddress: data?.address?.flatAddress || "",
          },
          bankDetails: {
            nameOnBank: data?.bankDetails?.nameOnBank || "",
            bankName: data?.bankDetails?.bankName || "",
            sortCode: data?.bankDetails?.sortCode || "",
            accountNumber: data?.bankDetails?.accountNumber || "",
          },
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (id) {
      getData();
    }
  }, [id]);

  return (
    <Box sx={{ width: "100%" }}>
      <Formik
        initialValues={values}
        enableReinitialize
        onSubmit={async (values) => {
          let data = {};
          user?.isEditable?.forEach((el) => {
            if (!!values[el]) {
              data[el] = values[el];
            } else {
              let noKey = ["address", "bankDetails"];
              noKey?.forEach((x) => {
                for (const key in values[x]) {
                  if (el === key) {
                    let dd = {
                      [el]: values[x][key],
                    };
                    data[x] = { ...data[x], ...dd };
                  }
                }
              });
            }
          });
          const formData = new FormData();
          formData.append("data", JSON.stringify(data));
          formData.append("token", token);

          const addressProofArr = Object?.values(addressProof) || [];
          const bankStatementsArr = Object?.values(bankStatements) || [];

          addressProofArr?.forEach((proof) => {
            formData.append("addressProof", proof);
          });

          bankStatementsArr?.forEach((statement) => {
            formData.append("bankStatements", statement);
          });

          try {
            setLoading(true);
            const { data } = await API_AXIOS_MULTIPART.post(
              `${Apis.updateUser}/${id}`,
              formData
            );
            toast.success(data.message);
          } catch (err) {
            console.log(err);
            toast.error(err.response.data);
          }
          setLoading(false);
        }}
      >
        {({ values, errors, handleBlur, handleChange, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <CustomBox style={{ padding: "2rem 2rem" }}>
              <CommonHeader
                title={"User Application"}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "25px",
                }}
              />
              <HorizontalStepper activeStep={currentStep} />
              {currentStep === 0 && (
                <>
                  <Grid container rowSpacing={2} columnSpacing={4} mt={2}>
                    <Grid item xs={12} sm={12} md={12}>
                      <Typography
                        sx={{
                          color: "#202020",
                          fontSize: "20px",
                          fontWeight: "600",
                        }}
                      >
                        PERSONAL INFORMATION
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"First Name"}
                        name="name"
                        placeholder={"First Name"}
                        value={values.name}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled && !user?.isEditable?.includes("name")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Last Name"}
                        placeholder={"Last Name"}
                        name="lastName"
                        value={values.lastName}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("lastName")
                        }
                      />
                    </Grid>
                    {/* <Grid item xs={12} sm={6} md={6}>
                  <CustomTextInput
                    label={"Email Address"}
                    name="email"
                    placeholder={"Email Address"}
                    value={values.email}
                    onChange={handleChange}
                  />
                </Grid> */}
                    {/* <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    //value={formData.srManager}
                    name="role"
                    // handleChange={handleFormChange}
                    //handleBlur={handleBlur}
                    label="Role"
                    items={selectRole}
                  />
                </Grid> */}
                    <Grid item xs={12} sm={6} md={6}>
                      <SimpleDatePicker label={"D.O.B"} />
                    </Grid>
                  </Grid>
                  <Grid container rowSpacing={2} columnSpacing={4} mt={4}>
                    <Grid item xs={12} sm={12} md={12}>
                      <Typography
                        sx={{
                          color: "#202020",
                          fontSize: "20px",
                          fontWeight: "600",
                        }}
                      >
                        ADDRESS INFORMATION
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12}>
                      <CustomTextInput
                        label={"Current Address "}
                        name="address.flat"
                        placeholder={"House.no./Flat.no/Bulding Name"}
                        value={values.address.flat}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled && !user?.isEditable?.includes("flat")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={12} md={12}>
                      <CustomTextInput
                        label={"Permanent Address"}
                        name="address.flatAddress"
                        placeholder={"Address Line2"}
                        value={values.address.flatAddress}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("flatAddress")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"City"}
                        name="address.city"
                        placeholder={"City"}
                        value={values.address.city}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled && !user?.isEditable?.includes("city")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Country"}
                        name="address.country"
                        placeholder={"Country"}
                        value={values.address.country}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("country")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Postal Code"}
                        name="address.postCode"
                        placeholder={"Postal Code"}
                        value={values.address.postCode}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("postCode")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomFileInput
                        label={"Address Proof"}
                        file="addressProof"
                        onChange={(e) => {
                          setAddressProof(e.target.files);
                        }}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("addressProof")
                        }
                      />
                    </Grid>
                  </Grid>
                  <Grid container rowSpacing={2} columnSpacing={4} mt={4}>
                    <Grid item xs={12} sm={12} md={12}>
                      <Typography
                        sx={{
                          color: "#202020",
                          fontSize: "20px",
                          fontWeight: "600",
                        }}
                      >
                        BANK INFORMATION
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Bank Name"}
                        name="bankDetails.bankName"
                        placeholder={"Enter Bank Name"}
                        value={values.bankDetails.bankName}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("bankName")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Name on Bank Account"}
                        name="bankDetails.nameOnBank"
                        placeholder={"Enter Name on Bank Account"}
                        value={values.bankDetails.nameOnBank}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("nameOnBank")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Account Number"}
                        placeholder={"Account Number"}
                        name="bankDetails.accountNumber"
                        value={values.bankDetails.accountNumber}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("accountNumber")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <CustomTextInput
                        label={"Sort Code"}
                        placeholder={"Sort Code"}
                        name="bankDetails.sortCode"
                        value={values.bankDetails.sortCode}
                        onChange={handleChange}
                        disabled={
                          user?.isFilled &&
                          !user?.isEditable?.includes("sortCode")
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={12} md={12}>
                      <CustomFileInput
                        label={"Bank Statement"}
                        file="bankStatements"
                        onChange={(e) => {
                          //console.log("image",e.target.files)
                          setBankStatements(e.target.files);
                        }}
                      />
                    </Grid>
                  </Grid>
                </>
              )}
              {currentStep === 1 && <EmergencyContact />}
              {currentStep === 2 && <UserIdProof />}

              <Box
                sx={{
                  display: "flex",
                }}
              >
                {currentStep !== 0 && (
                  <Box sx={{ justifyContent: "left", width: "100%" }}>
                    <CustomBottom
                      onClick={prevStep}
                      hoverColor={{ backgroundColor: "#8F9BB3" }}
                      style={{
                        marginTop: "2rem",
                        width: "25%",
                        backgroundColor: "#8F9BB3",
                        "@media(max-width: 900px)": {
                          width: "40%",
                          "@media(max-width: 600px)": {
                            width: "90%",
                          },
                        },
                      }}
                    >
                      Back
                    </CustomBottom>
                  </Box>
                )}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "right",
                    width: "100%",
                  }}
                >
                  <CustomBottom
                    style={{
                      marginTop: "2rem",
                      width: "25%",
                      "@media(max-width: 900px)": {
                        width: "40%",
                        "@media(max-width: 600px)": {
                          justifyContent: "center",
                          width: "90%",
                        },
                      },
                    }}
                    onClick={nextStep}
                  >
                    Next
                  </CustomBottom>
                </Box>
              </Box>
            </CustomBox>
          </form>
        )}
      </Formik>
    </Box>
  );
};
