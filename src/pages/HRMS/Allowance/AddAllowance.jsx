import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  Grid,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useLocation } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import { useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

const AddAllowance = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const allowanceData = location?.state?.shift;
  const id = allowanceData?._id;

  const [loading, setLoading] = useState(false);
  const { users } = useSelector((state) => state.users);
  const [shiftOptions, setShiftOptions] = useState([]);
  const [departments, setDepartments] = useState([]);

  const {
    values,
    setFieldValue,
    handleChange,
    handleBlur,
    handleSubmit,
    refetch,
    errors,
    touched,
  } = useFormik({
    enableReinitialize: true,
    initialValues: {
      user: allowanceData?.user || "",
      group: allowanceData?.group || "",
      amount: allowanceData?.amount || "",
      date: allowanceData?.date ? dayjs(allowanceData.date) : "",
      remarks: allowanceData?.remarks || "",
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        if (id) {
          // Update
          const { data } = await API_AXIOS.put(
            `${Apis.updateExtraAllowance}/${id}`,
            values
          );
          toast.success(data?.message || "Allowance updated successfully");
        } else {
          // Add
          const { data } = await API_AXIOS.post(Apis.addAllowances, values);
          toast.success(data?.message || "Allowance added successfully");
        }

        resetForm();
        navigate("/HrManagement/allowance");
        if (refetch) refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFieldValue(name, value);
  };

  const handleBack = () => {
    window.history.back();
  };

  const filterUsers = useMemo(() => {
    return users?.map((user) => ({ value: user._id, label: user.name }));
  }, [users]);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { data } = await API_AXIOS.get(Apis.getListGroup);
        const mapped =
          data?.data?.map((dept) => ({
            value: dept._id,
            label: dept.name,
          })) || [];
        setDepartments(mapped);
      } catch (err) {
        console.error("Error fetching departments", err);
      }
    };

    fetchDepartments();
  }, []);

  const filterDepartments = useMemo(() => {
    return departments;
  }, [departments]);

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />
      <Box>
        <CustomBox style={{ border: "1px solid #463812" }}>
          <CommonHeader title={id ? "Update Allowance" : "Add Allowance"} />
          <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
            <Grid item xs={12} sm={6} md={6}>
              <CustomSelect
                value={values?.user}
                name="user"
                handleChange={handleFormChange}
                handleBlur={handleBlur}
                label="Select user"
                items={filterUsers}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomSelect
                value={values?.group}
                name="group"
                handleChange={handleFormChange}
                handleBlur={handleBlur}
                label="Select Group"
                items={filterDepartments}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomTextInput
                label="Amount"
                name="amount"
                placeholder="Enter Amount"
                value={values?.amount}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Select Date
              </Typography>
              <DatePicker
                value={values.date}
                onChange={(newValue) => setFieldValue("date", newValue)}
                sx={{ width: "100%" }}
                placeholder="start"
                format="DD/MM/YYYY"
                slotProps={{
                  field: {
                    size: "small",
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 0,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Remarks
              </Typography>
              <TextField
                name="remarks"
                value={values?.remarks}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                multiline
                rows={4}
                variant="outlined"
                placeholder="Enter remarks here"
              />
            </Grid>
          </Grid>

          <CustomBottom
            style={{
              marginTop: "2rem",
              marginBottom: "2rem",
              width: "20%",
              "@media(max-width: 600px)": {
                width: "100%",
              },
            }}
            loading={loading}
            onClick={handleSubmit}
          >
            {id ? "Update" : "Submit"}
          </CustomBottom>
        </CustomBox>
      </Box>
    </Box>
  );
};

export default AddAllowance;
