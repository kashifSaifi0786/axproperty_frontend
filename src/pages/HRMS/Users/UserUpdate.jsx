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
  const [loading, setLoading] = useState(false);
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

  const handleUserUpdateSubmit = async () => {
    try {
      setLoading(true);
      const { data } = await API_AXIOS.post(`${Apis.accessUpdate}/${id}`, {
        isEditable,
        remark,
      });
      toast.success(data?.message);
      navigate("/HrManagement/users");
    } catch (err) {
      toast.error(err?.response?.data);
      console.log("err");
    }
    setLoading(false);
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
              label={"First Name"}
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
              label={"D.O.B"}
              checked={isEditable.includes("DOB")}
              onChange={() => handleCheckboxChange("DOB")}
            />
            <CheckBox
              label={"Current Address"}
              checked={isEditable.includes("currentAdd")}
              onChange={() => handleCheckboxChange("currentAdd")}
            />
            <CheckBox
              label={"Permanent Address"}
              checked={isEditable.includes("permAdd")}
              onChange={() => handleCheckboxChange("permAdd")}
            />
            <CheckBox
              label={"Current City"}
              checked={isEditable.includes("currentCity")}
              onChange={() => handleCheckboxChange("currentCity")}
            />
             <CheckBox
              label={"Permanent City"}
              checked={isEditable.includes("permCity")}
              onChange={() => handleCheckboxChange("permCity")}
            />
            <CheckBox
              label={"Current Country"}
              checked={isEditable.includes("currentCountry")}
              onChange={() => handleCheckboxChange("currentCountry")}
            />
            <CheckBox
              label={"Permanent Country"}
              checked={isEditable.includes("permCountry")}
              onChange={() => handleCheckboxChange("permCountry")}
            />
            <CheckBox
              label={"Current PostCode"}
              checked={isEditable.includes("currentPostCode")}
              onChange={() => handleCheckboxChange("currentPostCode")}
            />
            <CheckBox
              label={"Permanent PostCode"}
              checked={isEditable.includes("permPostCode")}
              onChange={() => handleCheckboxChange("permPostCode")}
            />
            {/* <CheckBox
              label={"Address Proof"}
              checked={isEditable.includes("addressProof")}
              onChange={() => handleCheckboxChange("addressProof")}
            /> */}
            <CheckBox
              label={"Name Of Bank"}
              checked={isEditable.includes("bankName")}
              onChange={() => handleCheckboxChange("bankName")}
            />
            <CheckBox
              label={"Name On Bank Account"}
              checked={isEditable.includes("nameOnBank")}
              onChange={() => handleCheckboxChange("nameOnBank")}
            />
            <CheckBox
              label={"Account No."}
              checked={isEditable.includes("accountNumber")}
              onChange={() => handleCheckboxChange("accountNumber")}
            />
             <CheckBox
              label={"Sort Code"}
              checked={isEditable.includes("sortCode")}
              onChange={() => handleCheckboxChange("sortCode")}
            />
            <CheckBox
              label={"Emergency Contact's name"}
              checked={isEditable.includes("egcName")}
              onChange={() => handleCheckboxChange("egcName")}
            />
             <CheckBox
              label={"Emergency Contact's Mobile Number"}
              checked={isEditable.includes("egcMobile")}
              onChange={() => handleCheckboxChange("egcMobile")}
            />
             <CheckBox
              label={"Relation"}
              checked={isEditable.includes("egcRelation")}
              onChange={() => handleCheckboxChange("egcRelation")}
            />
             <CheckBox
              label={"Passport Number"}
              checked={isEditable.includes("passNumber")}
              onChange={() => handleCheckboxChange("passNumber")}
            />
             <CheckBox
              label={"Issue Date"}
              checked={isEditable.includes("passDateOfIssue")}
              onChange={() => handleCheckboxChange("passDateOfIssue")}
            />
             <CheckBox
              label={"Expiry Date"}
              checked={isEditable.includes("passExpiry")}
              onChange={() => handleCheckboxChange("passExpiry")}
            />
             <CheckBox
              label={"Visa Type"}
              checked={isEditable.includes("vType")}
              onChange={() => handleCheckboxChange("vType")}
            />
             <CheckBox
              label={"Visa Expity Date"}
              checked={isEditable.includes("vExpiry")}
              onChange={() => handleCheckboxChange("vExpiry")}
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

export default UserUpdate;
