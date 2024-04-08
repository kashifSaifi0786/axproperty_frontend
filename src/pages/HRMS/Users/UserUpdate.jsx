import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { useNavigate } from "react-router-dom";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CheckBox from "../../../components/HrManagements/CustomCheckBox";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

 const UserUpdate = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [remark, setRemark] = useState("");
  const [loading, setLoading] = useState(false)
  const id = searchParams.get("id");
  

  const [isEditable, setIsEditable] = useState([]);
  
  const handleCheckboxChange = (name) => {
    const updatedCheckboxes = [...isEditable];
    if (updatedCheckboxes.includes(name)) {
      const index = updatedCheckboxes.indexOf(name);
      updatedCheckboxes.splice(index, 1);
    } else {
      updatedCheckboxes.push(name);
    }
    setIsEditable(updatedCheckboxes);
  };

  const handleChange = (e) => {
    setRemark(e.target.value);
  };

  const handleGoBack = () => {
    window.history.back();
  };

  const handleUserUpdateSubmit = async() => {
    try {
      setLoading(true)
      const { data } = await API_AXIOS.post(`${Apis.accessUpdate}/${id}`,{isEditable, remark});
      toast.success(data?.message)
      navigate("/HrManagement/users")
    } catch (err) {
      toast.error(err?.response?.data)
      console.log("err");
    }
    setLoading(false)
  };

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <BackBox onClick={handleGoBack} />
        <CustomBox style={{ p: 3 }}>
          <CommonHeader title={"Send Application for Update"} />
          <CustomTextInput
            labelStyle={{ marginTop: "2rem" }}
            label={"Remarks"}
            placeholder={"Type Here....."}
            multiline={2}
            rows={4}
            value={remark}
            onChange={handleChange}
          />
          <Typography
            sx={{
              marginTop: "2rem",
              color: "#000000",
              fontSize: "13px",
              fontWeight: "500",
            }}
          >
            Enable Fields Which Need To Be Edited
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <CheckBox
              label={"Frist Name"}
              checked={isEditable.includes("name")}
              onChange={() => handleCheckboxChange("name")}
            />
            <CheckBox
              label={"Last Name"}
              checked={isEditable.includes("lastName")}
              onChange={() => handleCheckboxChange("lastName")}
            />
            <CheckBox
              label={"Mobile Number"}
              checked={isEditable.includes("mobile")}
              onChange={() => handleCheckboxChange("mobile")}
            />
            {/* <CheckBox
              label={"Email Address"}
              checked={isEditable.includes("email")}
              onChange={() => handleCheckboxChange("email")}
            /> */}
            <CheckBox
              label={"House/Flat Address"}
              checked={isEditable.includes("flat")}
              onChange={() => handleCheckboxChange("flat")}
            />
            <CheckBox
              label={"City"}
              checked={isEditable.includes("city")}
              onChange={() => handleCheckboxChange("city")}
            />
            <CheckBox
              label={"Country"}
              checked={isEditable.includes("country")}
              onChange={() => handleCheckboxChange("country")}
            />
            <CheckBox
              label={"Post code"}
              checked={isEditable.includes("postCode")}
              onChange={() => handleCheckboxChange("postCode")}
            />
            <CheckBox
              label={"Address Proof"}
              checked={isEditable.includes("addressProof")}
              onChange={() => handleCheckboxChange("addressProof")}
            />
            <CheckBox
              label={"Name Of Bank"}
              checked={isEditable.includes("bankName")}
              onChange={() => handleCheckboxChange("bankName")}
            />
            {/* <CheckBox
              label={"Name On Bank Account"}
              checked={selectedCheckboxes.includes("nameOnBankAccount")}
              onChange={() => handleCheckboxChange("nameOnBankAccount")}
            /> */}
            <CheckBox
              label={"Account No."}
              checked={isEditable.includes("accountNumber")}
              onChange={() => handleCheckboxChange("accountNumber")}
            />
          </Box>
          <CustomBottom
            style={{
              width: "20%",
              marginTop: "2rem",
              "@media(max-width: 600px)": {
                width: "100% !important",
              },
            }}
            loading={loading}
            onClick={handleUserUpdateSubmit}
          >
            Submit
          </CustomBottom>
        </CustomBox>
      </Box>
    </>
  );
};

export default UserUpdate
