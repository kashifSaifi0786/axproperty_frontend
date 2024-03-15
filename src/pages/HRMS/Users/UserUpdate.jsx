import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { useNavigate } from "react-router-dom";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CheckBox from "../../../components/HrManagements/CustomCheckBox";

export const UserUpdate = () => {
  const navigate = useNavigate();
  const [checkboxes, setCheckboxes] = useState({
    firstName: false,
    lastName: false,
    mobileNumber: false,
    emailAddress: false,
    houseFlatAddress: false,
    city: false,
    country: false,
    postCode: false,
    addressProof: false,
    nameOfBank: false,
    nameOnBankAccount: false,
    accountNo: false,
  });

 

  const handleCheckboxChange = (name) => {
    setCheckboxes({ ...checkboxes, [name]: !checkboxes[name] });
  };

  const handleGoBack = () => {
    navigate("/HrManagement/userDetails");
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
              checked={checkboxes.firstName}
              onChange={() => handleCheckboxChange("firstName")}
            />
            <CheckBox
              label={"Last Name"}
              checked={checkboxes.lastName}
              onChange={() => handleCheckboxChange("lastName")}
            />
            <CheckBox
              label={"Mobile Number"}
              checked={checkboxes.mobileNumber}
              onChange={() => handleCheckboxChange("mobileNumber")}
            />
            <CheckBox
              label={"Email Address"}
              checked={checkboxes.emailAddress}
              onChange={() => handleCheckboxChange("emailAddress")}
            />
            <CheckBox
              label={"House/Flat Address"}
              checked={checkboxes.houseFlatAddress}
              onChange={() => handleCheckboxChange("houseFlatAddress")}
            />
            <CheckBox
              label={"City"}
              checked={checkboxes.city}
              onChange={() => handleCheckboxChange("city")}
            />
            <CheckBox
              label={"Country"}
              checked={checkboxes.country}
              onChange={() => handleCheckboxChange("country")}
            />
            <CheckBox
              label={"Post code"}
              checked={checkboxes.postCode}
              onChange={() => handleCheckboxChange("postCode")}
            />
            <CheckBox
              label={"Address Proof"}
              checked={checkboxes.addressProof}
              onChange={() => handleCheckboxChange("addressProof")}
            />
            <CheckBox
              label={"Name Of Bank"}
              checked={checkboxes.nameOfBank}
              onChange={() => handleCheckboxChange("nameOfBank")}
            />
            <CheckBox
              label={"Name On Bank Account"}
              checked={checkboxes.nameOnBankAccount}
              onChange={() => handleCheckboxChange("nameOnBankAccount")}
            />
            <CheckBox
              label={"Account No."}
              checked={checkboxes.accountNo}
              onChange={() => handleCheckboxChange("accountNo")}
            />
          </Box>
          <CustomBottom style={{ width: "20%", marginTop: "2rem" }}>
            Submit
          </CustomBottom>
        </CustomBox>
      </Box>
    </>
  );
};
