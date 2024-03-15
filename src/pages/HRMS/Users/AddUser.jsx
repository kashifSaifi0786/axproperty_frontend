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
import Apis from "../../../utils/apis";

export const HrAddUser = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [teamName, setTeamName] = useState("");
  const [srManagerOption, setSrManagerOption] = useState([]);
  const [teamOption, setTeamOption] = useState([]);
  const [roleOption, setRoleOption] = useState([]);
  
  const [formData, setFormData] = useState({
    srManager: "",
    team: "",
    role: ""
    
  });

  useEffect(() => {
    const getSenoirManager = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.hrmsUser}?page=all&search=sr`
        );
        setSrManagerOption(
          data?.data?.map((us) => ({ value: us._id, label: us.name }))
        );
       
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getSenoirManager();
  },[]);
  useEffect(() => {
    const getTeams = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getTeamBySrManager}/${formData.srManager}`
        );
        setTeamOption(
          data?.data
        );
       
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if(formData?.srManager){
      setFormData(state => ({...state, team: ""}))
      getTeams();
    } 
  },[formData.srManager]);

  useEffect(() => {
    const getRole = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getAvailableRoles}/${formData.team}`
        );
        setRoleOption(
          data?.data
        );
       
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if(formData?.team) {
      setFormData(state => ({...state, role: ""}))
      getRole();
    }
  },[formData.team]);

  const handleChange = (fieldName) => (event) => {
    setFormData({
      ...formData,
      [fieldName]: event.target.value,
    });
  };

  const handleBlur = () => {
    // Handle onBlur event if needed
  };

 

  const handleBack = () => {
    navigate("/HrManagement/users");
    
  };

  const handleCompletion = () => {
    navigate("/HrManagement/userDetails");
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      {/* {Back Botton} */}
      <BackBox onClick={handleBack} />
      <CustomBox style={{ border: "1px solid #463812" }}>
        <CommonHeader title={"Add User"} />
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"First Name"}
              placeholder="First Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Last Name"}
              placeholder="Last Name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Email Address"}
              placeholder="Email Address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Mobile Number"}
              placeholder="Mobile Number"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomSelect
              value={formData.srManager}
              handleChange={handleChange("srManager")}
              handleBlur={handleBlur}
              label="Select Sr.Manager"
              items={srManagerOption}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomSelect
              value={formData.team}
              handleChange={handleChange("team")}
              handleBlur={handleBlur}
              label="Team"
              items={teamOption}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomSelect
              value={formData.role}
              handleChange={handleChange("role")}
              handleBlur={handleBlur}
              label="Select Role"
              items={roleOption}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label={"Team Name"}
              placeholder="Team Name"
              value={teamName}
              onChange={(event) => setTeamName(event.target.value)}
            />
          </Grid>
        </Grid>
        
        <CustomBottom
          style={{ marginTop: "2rem", width: "30%" }}
          onClick={handleCompletion}
        >
          Send For Completion
        </CustomBottom>
      </CustomBox>
    </Box>
  );
};
