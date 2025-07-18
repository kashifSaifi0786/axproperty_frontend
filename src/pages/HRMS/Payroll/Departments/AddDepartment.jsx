import { Box, Grid, Typography } from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import { CustomBox } from "../../../../components/HrManagements/CustomBox";
import { useFormik } from "formik";
import CustomTextInput from "../../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../../components/HrManagements/CustomSelect";
import { TimePicker } from "@mui/x-date-pickers";
import { CustomBottom } from "../../../../components/HrManagements/CustomBottom";
import { useDispatch, useSelector } from "react-redux";
import { shiftType } from "../../../../utils/menuItems";
import { API_AXIOS } from "../../../../http/interceptor";
import Apis from "../../../../utils/apis";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { BackBox } from "../../../../components/HrManagements/BackBox";
import PaginatedSearch from "../../../../components/PaginatedSearch";
import {
  departmentApi,
  useGetDepartmentDetailsByIdQuery,
} from "../../../../store/services/department";

const AddDepartment = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const { data } = useGetDepartmentDetailsByIdQuery(id, {
    skip: !id,
  });

  const [timeValues, setTimeValues] = useState({
    startTime: "",
    endTime: "",
  });

  const {
    values,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: {
      name: "",
      departmentHead: "",
      shift: {
        type: "",
        detail: "",
        startTime: "",
        endTime: "",
      },
    },
    onSubmit: async (values) => {
      try {
        setLoading(true);
        let sendingValues = { ...values };

        if (values.shift.type === "normal") {
          delete values.shift.startTime;
          delete values.shift.endTime;
        } else {
          delete values.shift.detail;
        }

        if (id) {
          const { data } = await API_AXIOS.put(
            `${Apis.departments}/${id}`,
            sendingValues
          );
          toast.success(data?.message);
        } else {
          const { data } = await API_AXIOS.post(
            `${Apis.addDepartment}`,
            sendingValues
          );
          toast.success(data?.message);
        }

        dispatch(departmentApi.util.invalidateTags(["Departments"]));
        navigate("/HrManagement/payroll/department");
      } catch (err) {
        toast.error(err.response.data?.message || err.response.data);
        console.log("err", err);
      } finally {
        setLoading(false);
      }
    },
  });

  const filterUsers = useMemo(() => {
    return users?.map((user) => ({ value: user._id, label: user.name }));
  }, [users]);

  useEffect(() => {
    if (data) {
      const type = data.shift?.type;

      if (type === "custom") {
        const today = dayjs().format("YYYY-MM-DD");

        setTimeValues({
          startTime: dayjs(`${today}T${data.shift.startTime}`),
          endTime: dayjs(`${today}T${data.shift.endTime}`),
        });
      }
      setValues((prev) => {
        return {
          name: data.name,
          departmentHead: data.departmentHead?._id,
          shift: {
            type: data.shift?.type,
            ...(type === "custom"
              ? {
                  startTime: data.shift.startTime,
                  endTime: data.shift.endTime,
                }
              : { detail: data.shift?.detail }),
          },
        };
      });
    }
  }, [data]);

  console.log(values);
  return (
    <Box sx={{ width: "100%" }}>
      <BackBox />

      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
        <Box
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            width: "fit-content",
          }}
          borderBottom={"1px solid #FFC857"}
        >
          Department
        </Box>
        <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
          <Grid item xs={12} sm={6} md={6}>
            <CustomTextInput
              label="Department Name"
              name="name"
              placeholder="Department Name"
              value={values.name}
              onChange={handleChange}
              // error={errors.name}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomSelect
              value={values.departmentHead}
              name="departmentHead"
              handleChange={handleChange}
              handleBlur={handleBlur}
              label="Department Head"
              items={filterUsers}
            />
            {/* {errors.referredBy && touched.referredBy ? (
                <Box sx={{ color: "red" }}>{errors.referredBy}</Box>
              ) : null} */}
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomSelect
              value={values.shift?.type}
              name="shift.type"
              handleChange={handleChange}
              label="Shift Type"
              items={shiftType}
            />
          </Grid>
          {values?.shift?.type === "normal" ? (
            <Grid item xs={12} sm={6} md={6}>
              <Typography
                sx={{
                  fontSize: 15,
                  mb: 0,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Shift
              </Typography>
              <PaginatedSearch
                initialValue={values.shift?.detail}
                finalValue={(v) => setFieldValue("shift.detail", v)}
                getOptionLabel={(option) => option?.name}
                api={Apis.getShiftList}
                placeholder={"Select Shift"}
              />
            </Grid>
          ) : (
            <>
              <Grid item xs={12} sm={6} md={6}>
                <Typography
                  sx={{
                    fontSize: 15,
                    mb: 0,
                    fontWeight: 600,
                    color: "#000000",
                  }}
                >
                  Start Time
                </Typography>
                <TimePicker
                  value={timeValues.startTime}
                  onChange={(newValue) => {
                    setFieldValue(
                      "shift.startTime",
                      dayjs(newValue).format("HH:mm")
                    );
                    setTimeValues((prev) => ({ ...prev, startTime: newValue }));
                  }}
                  sx={{ width: "100%" }}
                  slotProps={{
                    field: {
                      size: "small",
                      marginTop: 0,
                    },
                  }}
                />
                {/* {errors.date && touched.date ? (
                <Box sx={{ color: "red" }}>{errors.date}</Box>
              ) : null} */}
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <Typography
                  sx={{
                    fontSize: 15,
                    mb: 0,
                    fontWeight: 600,
                    color: "#000000",
                  }}
                >
                  End Time
                </Typography>
                <TimePicker
                  value={timeValues.endTime}
                  onChange={(newValue) => {
                    setFieldValue(
                      "shift.endTime",
                      dayjs(newValue).format("HH:mm")
                    );
                    setTimeValues((prev) => ({ ...prev, endTime: newValue }));
                  }}
                  sx={{ width: "100%" }}
                  slotProps={{
                    field: {
                      size: "small",
                      marginTop: 0,
                    },
                  }}
                />
                {/* {errors.date && touched.date ? (
              <Box sx={{ color: "red" }}>{errors.date}</Box>
            ) : null} */}
              </Grid>
            </>
          )}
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
          Submit
        </CustomBottom>
      </CustomBox>
    </Box>
  );
};

export default AddDepartment;
