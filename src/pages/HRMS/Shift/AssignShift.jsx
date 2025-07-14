import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  Grid,
  MenuItem,
  OutlinedInput,
  Select,
  Typography,
} from "@mui/material";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import CustomSelect from "../../../components/HrManagements/CustomSelect";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import { useFormik } from "formik";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const AssignShift = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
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
    initialValues: {
      users: [],
      departments: [],
      shift: "",
    },
    // validationSchema: ShiftSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);

        const isUserSelected = values.users.length > 0;
        const isDepartmentSelected = values.departments.length > 0;

        if (isUserSelected && isDepartmentSelected) {
          toast.error("Please select either users or departments, not both.");
          setLoading(false);
          return;
        }

        const payload = {};

        // Add only users or departments
        if (isUserSelected) {
          payload.users = values.users;
        } else if (isDepartmentSelected) {
          payload.departments = values.departments;
        }

        // Set shift based on conditions
        if (values.shift === "remove" && isUserSelected) {
          payload.shift = "default";
        } else if (values.shift === "custom") {
          payload.shift = {
            type: "custom",
            startTime: values.startTime,
            endTime: values.endTime,
          };
        } else {
          payload.shift = {
            type: "normal",
            detail: values.shift,
          };
        }

        const { data } = await API_AXIOS.post(Apis.assignShift, payload);
        toast.success(data?.message || "Shift assigned successfully");

        resetForm();
        navigate("/HrManagement/shift");
        if (refetch) refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const handleFormChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;

    if (name === "users") {
      setFieldValue("departments", []);
    }
    if (name === "departments") {
      setFieldValue("users", []);
    }

    setFieldValue(name, value);
  };

  const handleBack = () => {
    window.history.back();
  };

  const filterUsers = useMemo(() => {
    return users?.map((user) => ({ value: user._id, label: user.name }));
  }, [users]);
  useEffect(() => {
    const fetchShifts = async () => {
      setLoading(true);
      try {
        const { data } = await API_AXIOS.get(`${Apis.getShiftList}`, {
          params: {
            page: 1,
            limit: Number.MAX_SAFE_INTEGER,
            search: "",
          },
        });

        const dynamicShifts =
          data?.data?.map((item) => ({
            value: item._id,
            label: item.name,
          })) || [];

        const finalOptions = [
          { value: "remove", label: "Remove Shift from User" },
          ...dynamicShifts,
          { value: "custom", label: "Custom" },
        ];

        setShiftOptions(finalOptions);
      } catch (error) {
        console.error("Error fetching shifts:", error);
      }
      setLoading(false);
    };

    fetchShifts();
  }, []);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { data } = await API_AXIOS.get(Apis.allDepartments);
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
          <CommonHeader title={"Assign Shift"} />
          <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 0,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Select Users
              </Typography>
              <Select
                multiple
                name="users"
                value={values.users}
                onChange={(event) => {
                  const {
                    target: { value },
                  } = event;

                  setFieldValue(
                    "users",
                    typeof value === "string" ? value.split(",") : value
                  );
                  setFieldValue("departments", []);
                }}
                input={
                  <OutlinedInput
                    id="select-multiple-chip"
                    sx={{
                      padding: "4px 8px",
                      width: "100%",
                      "& .MuiSelect-select": {
                        padding: "4px 8px !important",
                      },
                    }}
                  />
                }
                renderValue={(selected) => (
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 0.5,
                    }}
                  >
                    {selected.map((userId) => (
                      <Chip
                        key={userId}
                        label={
                          users.find((user) => user._id === userId)?.name ||
                          "Unknown"
                        }
                      />
                    ))}
                  </Box>
                )}
              >
                {filterUsers?.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </Select>

              {/* {errors?.users && touched?.users ? (
                <Box sx={{ color: "red" }}>{errors?.users}</Box>
              ) : null} */}
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Typography
                sx={{
                  fontSize: 16,
                  mb: 0,
                  fontWeight: 600,
                  color: "#000000",
                }}
              >
                Select Departments
              </Typography>
              <Select
                multiple
                name="departments"
                value={values.departments}
                onChange={(event) => {
                  const {
                    target: { value },
                  } = event;

                  setFieldValue(
                    "departments",
                    typeof value === "string" ? value.split(",") : value
                  );
                  setFieldValue("users", []);
                }}
                input={
                  <OutlinedInput
                    id="select-multiple-chip"
                    sx={{
                      padding: "4px 8px",
                      width: "100%",
                      "& .MuiSelect-select": {
                        padding: "4px 8px !important",
                      },
                    }}
                  />
                }
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip
                        key={value}
                        label={
                          departments.find((d) => d.value === value)?.label ||
                          "Unknown"
                        }
                      />
                    ))}
                  </Box>
                )}
              >
                {filterDepartments.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <CustomSelect
                value={values?.shift}
                name="shift"
                handleChange={handleFormChange}
                handleBlur={handleBlur}
                label="Select Shift"
                items={
                  values?.departments?.length > 0
                    ? shiftOptions.filter((opt) => opt.value !== "remove")
                    : shiftOptions
                }
              />

              {/* {errors?.startTime && touched?.startTime ? (
                <Box sx={{ color: "red" }}>{errors?.startTime}</Box>
              ) : null} */}
            </Grid>
            <Grid item xs={12} sm={6} md={6}></Grid>
            {values.shift === "custom" && (
              <>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomTextInput
                    label="Start Time"
                    name="startTime"
                    placeholder="Start Time"
                    value={values?.startTime}
                    type="time"
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <CustomTextInput
                    label="End Time"
                    name="endTime"
                    placeholder="End Time"
                    value={values?.endTime}
                    type="time"
                    onChange={handleChange}
                  />
                  {errors?.endTime && touched?.endTime ? (
                    <Box sx={{ color: "red" }}>{errors?.endTime}</Box>
                  ) : null}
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
    </Box>
  );
};

export default AssignShift;
