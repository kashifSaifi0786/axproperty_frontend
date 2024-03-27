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
  const [remark, setRemark] = useState("");
  // const [checkboxes, setCheckboxes] = useState({
  //   firstName: false,
  //   lastName: false,
  //   mobileNumber: false,
  //   emailAddress: false,
  //   houseFlatAddress: false,
  //   city: false,
  //   country: false,
  //   postCode: false,
  //   addressProof: false,
  //   nameOfBank: false,
  //   nameOnBankAccount: false,
  //   accountNo: false,
  // });

  const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);
  const handleCheckboxChange = (name) => {
    const updatedCheckboxes = [...selectedCheckboxes];
    if (updatedCheckboxes.includes(name)) {
      const index = updatedCheckboxes.indexOf(name);
      updatedCheckboxes.splice(index, 1);
    } else {
      updatedCheckboxes.push(name);
    }
    setSelectedCheckboxes(updatedCheckboxes);
  };

  const handleChange = (e) => {
    setRemark(e.target.value);
  };

  const handleGoBack = () => {
    window.history.back();
  };

  // const handleCheckboxChange = (name) => {
  //   setCheckboxes({ ...checkboxes, [name]: !checkboxes[name] });
  // };

  const handleUserUpdateSubmit = () => {
    let value = { remark, selectedCheckboxes };
    console.log("value", value);
    //  try{

    //  }catch(err){
    //   console.log("err")
    //  }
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
              checked={selectedCheckboxes.includes("firstName")}
              onChange={() => handleCheckboxChange("firstName")}
            />
            <CheckBox
              label={"Last Name"}
              checked={selectedCheckboxes.includes("lastName")}
              onChange={() => handleCheckboxChange("lastName")}
            />
            <CheckBox
              label={"Mobile Number"}
              checked={selectedCheckboxes.includes("mobileNumber")}
              onChange={() => handleCheckboxChange("mobileNumber")}
            />
            <CheckBox
              label={"Email Address"}
              checked={selectedCheckboxes.includes("emailAddress")}
              onChange={() => handleCheckboxChange("emailAddress")}
            />
            <CheckBox
              label={"House/Flat Address"}
              checked={selectedCheckboxes.includes("houseFlatAddress")}
              onChange={() => handleCheckboxChange("houseFlatAddress")}
            />
            <CheckBox
              label={"City"}
              checked={selectedCheckboxes.includes("city")}
              onChange={() => handleCheckboxChange("city")}
            />
            <CheckBox
              label={"Country"}
              checked={selectedCheckboxes.includes("country")}
              onChange={() => handleCheckboxChange("country")}
            />
            <CheckBox
              label={"Post code"}
              checked={selectedCheckboxes.includes("postCode")}
              onChange={() => handleCheckboxChange("postCode")}
            />
            <CheckBox
              label={"Address Proof"}
              checked={selectedCheckboxes.includes("addressProof")}
              onChange={() => handleCheckboxChange("addressProof")}
            />
            <CheckBox
              label={"Name Of Bank"}
              checked={selectedCheckboxes.includes("nameOfBank")}
              onChange={() => handleCheckboxChange("nameOfBank")}
            />
            <CheckBox
              label={"Name On Bank Account"}
              checked={selectedCheckboxes.includes("nameOnBankAccount")}
              onChange={() => handleCheckboxChange("nameOnBankAccount")}
            />
            <CheckBox
              label={"Account No."}
              checked={selectedCheckboxes.includes("accountNo")}
              onChange={() => handleCheckboxChange("accountNo")}
            />
          </Box>
          <CustomBottom
            style={{
              width: "20%",
              marginTop: "2rem",
              "@media(max-width: 600px)": {
                width: "100% !important"
              },
            }}
            onClick={handleUserUpdateSubmit}
          >
            Submit
          </CustomBottom>
        </CustomBox>
      </Box>
    </>
  );
};
