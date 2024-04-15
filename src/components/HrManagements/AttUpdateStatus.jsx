import React, { useState } from "react";
import CustomSelect from "./CustomSelect";
import CustomTextInput from "./CustomInput";
import { CustomBottom } from "./CustomBottom";
import { useParams,useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import {toast} from "react-toastify"



const AttUpdateStatus = () => {
  const [status, setSelectedValue] = useState("status");
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {id} = useParams()
  const [remarks, setRemarks] = useState("")


  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };


  const updateStatus = [
    { value: "absent", label: "Absent" },
    { value: "present", label: "Present" },
    { value: "halfDay", label: "Half Day" },
    { value: "leave", label: "Leave" },
  ]

  const handleSubmit = async(id) => {
    try {
      setLoading(true)
      const { data } = await API_AXIOS.post(`${Apis.attUpdateStatus}/${id}`, {status, remarks});
      toast.success(data?.message)
      navigate("/HrManagement/attendence")
    } catch (err) {
      toast.error(err?.response?.data)
      console.log("error", err);
    }
    setLoading(false)
  };


  
  return (
    <>
      <CustomSelect
        labelStyle={{ marginTop: "1rem" }}
        value={status}
        handleChange={handleChange}
        label="Select Status"
        items={updateStatus}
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
        onClick={()=>handleSubmit(id)}
        loading={loading}
      >
        Update
      </CustomBottom>
    </>
  );
};

export default AttUpdateStatus;
