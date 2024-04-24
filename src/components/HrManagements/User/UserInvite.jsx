import React, {  useEffect, useState } from "react";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { toast } from "react-toastify";


const UserInvite = ({id, closeExpired, setPaginationModel}) => {
  const [loading, setLoading] = useState(false);
  const [remark, setRemark] = useState("");
  
  
  const handleChange = (e) => {
    setRemark(e.target.value);
  };


  const handleSubmit = async () => {
  
    try {
      setLoading(true);
      const { data } = await API_AXIOS.post(
        `${Apis.sendInvitation}/${id}`,
        { remark }
      );
      toast.success(data?.message);
      setPaginationModel({
        page: 0,
        pageSize: 10,
      });
      closeExpired()
      
      
    } catch (err) {
      toast.error(err?.response?.date);
      console.log(err);
    }
    setLoading(false);
  };

 
 

  
  return (
     <>
        <CustomTextInput
          labelStyle={{ marginTop: "2rem" }}
          label={"Remarks"}
          placeholder={"Type Here....."}
          multiline={2}
          value={remark}
          onChange={handleChange}
          rows={3}
        />
        <CustomBottom
          style={{ marginTop: "2rem", width: "40%" }}
          onClick={handleSubmit}
          loading={loading}
        >
          Resend Form
        </CustomBottom>
     </>
    
  );
};

export default UserInvite;


