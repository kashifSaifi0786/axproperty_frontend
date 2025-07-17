import React, { useState } from "react";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";

const CreatePermission = ({ onSubmit, userId }) => {
  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.permission, { userId });
      toast.success(data.message);
      if (onSubmit) onSubmit();
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CustomBox
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "20vh",
      }}
    >
      <CustomBottom loading={loading} onClick={handleSubmit}>
        Create Permission Set
      </CustomBottom>
    </CustomBox>
  );
};

export default CreatePermission;
