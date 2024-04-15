import React, { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import { Formik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";

 const HrAddUser = () => {
  const navigate = useNavigate();
  const [srManagerOption, setSrManagerOption] = useState([]);
  const [loading, setLoading] = useState(false)
  const [teamOption, setTeamOption] = useState([]);
  const [roleOption, setRoleOption] = useState([]);

  const [formData, setFormData] = useState({
    srManager: "",
    role: "",
    team: "",
  });
  const [values, setValues] = useState({
    name: "Deepak",
    lastName: "kumar",
    email: "deepak12@gmail.com",
    mobile: "7084930106",
    teamName: "team",
    joiningDate: "",
    salary: ""
  });

  useEffect(() => {
    const getSeniorManager = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsUser}/getSrManagers`
        );
        setSrManagerOption(
          data?.data?.map((us) => ({ value: us._id, label: us.name }))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getSeniorManager();
  }, []);

  useEffect(() => {
    const getTeams = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getTeamBySrManager}/${formData.srManager}`
        );
        setTeamOption(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (formData.srManager) {
      setFormData((state) => ({ ...state, team: "" }));
      getTeams();
    }
  }, [formData.srManager]);

  useEffect(() => {
    const getRole = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getAvailableRoles}/${formData.team}`
        );
        setRoleOption(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (formData.team) {
      setFormData((state) => ({ ...state, role: "" }));
      getRole();
    }
  }, [formData.team]);

  const handleFormChange = (e) => {
    setFormData((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  

  const handleBack = () => {
    window.history.back();
  };


 

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      {/* {Back Botton} */}
      <BackBox onClick={handleBack} />
      <Formik
        initialValues={{ ...values, ...formData }}
        enableReinitialize
        // validationSchema={HrmsAddUserSchema}
        onSubmit={async (values) => {
          

          try {
            setLoading(true)
            const { data } = await API_AXIOS.post(`${Apis.hrmsUser}`, {
              ...values,
              ...formData,
            });
           // const userData = await API_AXIOS.post(`${Apis}`)
            toast.success(data?.message)
            navigate("/HrManagement/users");
          } catch (err) {
            toast.error(err.response.data)
            console.log("err", err);
          }
          setLoading(false)
        }}
      >
        {({ values, errors,  handleBlur, setFieldValue, handleChange, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <CustomBox style={{ border: "1px solid #463812" }}>
              <CommonHeader title={"Add User"} />
              <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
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
                  <CustomTextInput
                    label={"Mobile Number"}
                    name="mobile"
                    placeholder="Mobile Number"
                    value={values.mobile}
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
                    value={values.joiningDate}
                    onChange={(newValue) =>
                      setFieldValue("joiningDate", newValue)
                    }
                  />
                </Grid> 
                 
                <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    value={formData.srManager}
                    name="srManager"
                    handleChange={handleFormChange}
                    handleBlur={handleBlur}
                    label="Select Sr.Manager"
                    items={srManagerOption}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    value={formData.team}
                    name="team"
                    handleChange={handleFormChange}
                    handleBlur={handleBlur}
                    label="Team"
                    items={teamOption}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomSelect
                    value={formData.role}
                    name="role"
                    handleChange={handleFormChange}
                    handleBlur={handleBlur}
                    label="Select Role"
                    items={roleOption}
                    //onBlur={handleBlur}
                    // error={errors.role}
                  />
                </Grid>
                {formData?.team === "new" && (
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
                style={{ marginTop: "2rem", width: "30%", "@media(max-width: 600px)":{
                  width: "100%"
                } }}
                loading={loading}
                type="submit"
              >
                Send For Completion
              </CustomBottom>
            </CustomBox>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default HrAddUser
