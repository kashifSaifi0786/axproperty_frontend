import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../../http/interceptor";
import { Formik, useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import dayjs from "dayjs";
import { PhoneInput } from "react-international-phone";
import { activeStatus } from "../../../utils/menuItems";

const HrAddUser = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [srManagerOption, setSrManagerOption] = useState([]);
  const [loading, setLoading] = useState(false);
  const [teamOption, setTeamOption] = useState([]);
  const [roleOption, setRoleOption] = useState([]);
  const { values, setFieldValue, handleChange, handleBlur, handleSubmit } =
    useFormik({
      initialValues: {
        name: "",
        lastName: "",
        email: "",
        mobile: "",
        teamName: "",
        dateOfJoining: "",
        exitDate: "",
        empCode: "",
        salary: "",
        activeStatus: "onboard",
        srManager: "",
        role: "",
        team: "",
      },

      onSubmit: async (values) => {
        try {
          setLoading(true);
          if (id) {
            const { role, srManager, team, teamName, ...rest } = values;

            const formDate = new FormData();
            formDate.append("data", JSON.stringify(rest));
            const { data } = await API_AXIOS_MULTIPART.post(
              `${Apis.updateUser}/${id}`,
              formDate
            );

            toast.success(data?.message);
          } else {
            const { data } = await API_AXIOS.post(`${Apis.hrmsUser}`, {
              ...values,
              addedFrom: "hrms",
            });

            toast.success(data?.message);
          }

          navigate("/HrManagement/users");
        } catch (err) {
          toast.error(err.response.data);
          console.log("err", err);
        }
        setLoading(false);
      },
    });

  const getUser = async () => {
    try {
      const { data } = await API_AXIOS.get(`${Apis.getHrmsUserDetails}/${id}`);

      setFieldValue("name", data?.name);
      setFieldValue("lastName", data?.lastName);
      setFieldValue("mobile", data?.mobile);
      setFieldValue("empCode", data?.empCode);
      setFieldValue("email", data?.email);
      setFieldValue("salary", data?.salary);
      setFieldValue("dateOfJoining", dayjs(data?.dateOfJoining));
      setFieldValue("activeStatus", data?.activeStatus);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (id) getUser();
  }, [id]);

  useEffect(() => {
    const getSeniorManager = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsUser}/getSrManagers`);
        setSrManagerOption(
          data?.data?.map((us) => ({ value: us._id, label: us.name }))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (!id) getSeniorManager();
  }, [id]);

  useEffect(() => {
    const getTeams = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getTeamBySrManager}/${values?.srManager}`
        );
        setTeamOption(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (values?.srManager && !id) {
      // setFormData((state) => ({ ...state, team: "" }));
      getTeams();
    }
  }, [values?.srManager, id]);

  useEffect(() => {
    const getRole = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getAvailableRoles}/${values?.team}`
        );
        setRoleOption(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (values?.team && !id) {
      // setFormData((state) => ({ ...state, role: "" }));
      getRole();
    }
  }, [values?.team, id]);

  const handleFormChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFieldValue(name, value);
  };

  const handleBack = () => {
    window.history.back();
  };

  const handlePhoneInputChange = (phone) => {
    setFieldValue("mobile", phone);
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      {/* {Back Botton} */}
      <BackBox onClick={handleBack} />
      <Box>
        <CustomBox style={{ border: "1px solid #463812" }}>
          <CommonHeader title={id ? "Update User" : "Add User"} />
          <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label="First Name(As per Passport)"
                name="name"
                placeholder="First Name"
                value={values.name}
                onChange={handleChange}
                // error={errors.name}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label="Last Name(As per Passport)"
                name="lastName"
                placeholder="Last Name"
                value={values.lastName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              {/* <CustomTextInput
                label={"Mobile Number"}
                name="mobile"
                placeholder="Mobile Number"
                value={values.mobile}
                onChange={handleChange}
              /> */}
              <>
                <Typography
                  sx={{
                    color: "#000000",
                    fontWeight: "600",
                    fontSize: "15px",
                    marginBottom: "2px",
                    "@media(max-width:600px)": {
                      fontSize: "13px",
                    },
                  }}
                >
                  Mobile Number
                </Typography>
                <PhoneInput
                  inputStyle={{
                    width: "100%",
                  }}
                  defaultCountry="ae"
                  placeholder="Mobile Number"
                  value={values.mobile}
                  onChange={handlePhoneInputChange}
                />
                {/* {phoneError && (
              <Typography
                sx={{ color: "red", fontSize: "12px", marginTop: "4px" }}
              >
                {phoneError}
              </Typography>
            )} */}
              </>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label={"Employee Code"}
                name="empCode"
                placeholder="Employee Code"
                value={values.empCode}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label={"Email Address"}
                name="email"
                placeholder="Email Address"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                // error={errors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label={"Salary"}
                name="salary"
                placeholder="0.00"
                value={values.salary}
                onChange={handleChange}
                onBlur={handleBlur}
                // error={errors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <SimpleDatePicker
                label={"Date of Joining"}
                value={values.dateOfJoining}
                onChange={(newValue) =>
                  setFieldValue("dateOfJoining", newValue)
                }
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <CustomSelect
                value={values.activeStatus}
                name="activeStatus"
                handleChange={handleChange}
                label="Active Status"
                items={activeStatus}
              />
            </Grid>

            {id && (
              <Grid item xs={12} sm={6} md={6}>
                <SimpleDatePicker
                  label={"Exit Date"}
                  value={values.exitDate}
                  onChange={(newValue) => setFieldValue("exitDate", newValue)}
                />
              </Grid>
            )}

            {!id && (
              <>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    value={values.srManager}
                    name="srManager"
                    handleChange={handleFormChange}
                    // handleChange={(v) =>
                    //   setFieldValue("srManager", v?.target?.value)
                    // }
                    handleBlur={handleBlur}
                    label="Select Sr.Manager"
                    items={srManagerOption}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    value={values?.team}
                    name="team"
                    handleChange={handleFormChange}
                    handleBlur={handleBlur}
                    label="Team"
                    items={teamOption}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    value={values?.role}
                    name="role"
                    handleChange={handleFormChange}
                    handleBlur={handleBlur}
                    label="Select Role"
                    items={roleOption}
                    //onBlur={handleBlur}
                    // error={errors.role}
                  />
                </Grid>
              </>
            )}
            {values?.team === "new" && (
              <Grid item xs={12} sm={6} md={6}>
                <CustomTextInput
                  label={"Team Name"}
                  name="teamName"
                  placeholder="Team Name"
                  value={values.teamName}
                  onChange={handleChange}
                />
              </Grid>
            )}
          </Grid>

          <CustomBottom
            style={{
              marginTop: "2rem",
              width: "30%",
              "@media(max-width: 600px)": {
                width: "100%",
              },
            }}
            loading={loading}
            onClick={handleSubmit}
          >
            {id ? "Update User" : "Send For Completion"}
          </CustomBottom>
        </CustomBox>
      </Box>
    </Box>
  );
};

export default HrAddUser;
