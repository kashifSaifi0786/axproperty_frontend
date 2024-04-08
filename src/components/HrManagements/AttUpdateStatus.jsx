import React, { useState } from "react";
import CustomSelect from "./CustomSelect";
import CustomTextInput from "./CustomInput";
import { CustomBottom } from "./CustomBottom";
import { useParams,useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import {toast} from "react-toastify"



const AttUpdateStatus = () => {
  const [selectedValue, setSelectedValue] = useState("status");
  const navigate = useNavigate()
  const {id} = useParams()
  const [remarks, setRemarks] = useState("")


  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };


  const status = [
    { value: "absent", label: "Absent" },
    { value: "present", label: "Present" },
    { value: "halfDay", label: "Half Day" },
    { value: "leave", label: "Leave" },
  ]

  const handleSubmit = async() => {
    console.log("values", selectedValue, remarks)
    try {
      const { data } = await API_AXIOS.post(`${Apis.attUpdateStatus}/${id}`, {selectedValue, remarks});
      toast.success(data?.message)
      navigate("/HrManagement/attendence")
    } catch (err) {
      toast.error(err?.response?.data)
      console.log("error", err);
    }
  };



  return (
    <>
      <CustomSelect
        labelStyle={{ marginTop: "1rem" }}
        value={selectedValue}
        handleChange={handleChange}
        label="Select Status"
        items={status}
      />
      <CustomTextInput
        labelStyle={{ marginTop: "2rem" }}
        label={"Remarks"}
        value={remarks}
        onChange={(e)=> setRemarks(e.target.value)}
        placeholder={"Type Here....."}
        multiline={2}
        rows={3}
      />
      <CustomBottom
        style={{
          marginTop: "2rem",
          width: "25%",
          "@media(max-width: 600px)": {
            width: "100%",
          },
        }}
        onClick={handleSubmit}
      >
        Update
      </CustomBottom>
    </>
  );
};

export default AttUpdateStatus;
