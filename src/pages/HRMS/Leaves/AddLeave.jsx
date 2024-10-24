import React, { useState } from "react";
import { Box, Grid } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { useNavigate } from "react-router-dom";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import SimpleDatePicker from "../../../components/HrManagements/SimpleDatePicker";
import CustomFileInput from "../../../components/HrManagements/CustomFileInput";
import { Formik } from "formik";
import { API_AXIOS_MULTIPART } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { useSelector } from "react-redux";
import { LeavePayType, LeaveType, userTypes } from "../../../utils/menuItems";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import CustomRadio from "../../../components/CustomRadio";

const getMinDate = () => {
  // const currentDate = new Date();
  // const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 26);
  // return previousMonth;
  const currentDate = dayjs();
  const previousMonth = currentDate.subtract(1, "month").set("date", 28);
  return previousMonth;
};

const AddLeave = () => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const [attachment, setAttachment] = useState([]);
  const [loading, setLoading] = useState(false);

  const [values, setValues] = useState({
    // user: "",
    name: auth?.name || "",
    lastName: auth?.lastName || "",
    role: userTypes[auth?.role] || "",
    reason: "",
    startDate: dayjs(Date.now()) || "",
    endDate: dayjs(Date.now()) || "",
    payType: "paid",
    leaveType: "fullDay",
    // attachments: ""
    remarks: "",
  });

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <Formik
        initialValues={values}
        enableReinitialize
        onSubmit={async (values) => {
          const formData = new FormData();
          formData.append("data", JSON.stringify(values));
          const attachmentArr = Object?.values(attachment) || [];
          attachmentArr?.forEach((attachment) => {
            formData.append("attachments", attachment);
          });

          try {
            setLoading(true);
            const { data } = await API_AXIOS_MULTIPART.post(
              `${Apis.hrmsLeave}`,
              formData
            );
            toast.success(data?.message);
            navigate("/HrManagement/leaves");
          } catch (err) {
            toast.error(err?.response?.data);
            console.log("err", err);
          }
          setLoading(false);
        }}
      >
        {({ values, handleChange, setFieldValue, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <CustomBox style={{ border: "1px solid #463812" }}>
              <CommonHeader title={"Leave Application"} />
              <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomTextInput
                    label={"First Name"}
                    disabled
                    name={"name"}
                    placeholder={"First Name"}
                    value={values.name}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomTextInput
                    label={"Last Name"}
                    disabled
                    placeholder={"Last Name"}
                    name={"lastName"}
                    value={values.lastName}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomTextInput
                    label={"Role"}
                    placeholder={"Role"}
                    disabled
                    name={"role"}
                    value={values.role}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <CustomTextInput
                    label={"Reason For leave"}
                    rows={3}
                    placeholder={"Type Here..."}
                    name={"reason"}
                    multiline={true}
                    value={values.reason}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <CustomRadio
                    items={LeaveType}
                    label={"Leave Type"}
                    row
                    value={values.leaveType}
                    name={"leaveType"}
                    handleChange={handleChange}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={6}>
                  <SimpleDatePicker
                    label={"Start Date"}
                    value={values.startDate}
                    minDate={getMinDate()}
                    onChange={(newValue) =>
                      setFieldValue("startDate", newValue)
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <SimpleDatePicker
                    label={"End Date"}
                    value={values.endDate}
                    minDate={getMinDate()}
                    onChange={(newValue) => setFieldValue("endDate", newValue)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <CustomRadio
                    items={LeavePayType}
                    label={"Pay Type"}
                    row
                    value={values.payType}
                    name={"payType"}
                    handleChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <CustomFileInput
                    label={"Attach Supported Document"}
                    file="attachment"
                    onChange={(e) => {
                      setAttachment(e.target.files);
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <CustomTextInput
                    label={"Special Remarks"}
                    name="remarks"
                    value={values.remarks}
                    placeholder={"Type Here..."}
                    rows={4}
                    multiline={true}
                    onChange={handleChange}
                  />
                </Grid>
              </Grid>
              <CustomBottom
                style={{
                  marginTop: "2rem",
                  width: "20%",
                  "@media(max-width: 600px)": {
                    width: "100%",
                  },
                }}
                loading={loading}
                type="submit"
              >
                Submit
              </CustomBottom>
            </CustomBox>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default AddLeave;
