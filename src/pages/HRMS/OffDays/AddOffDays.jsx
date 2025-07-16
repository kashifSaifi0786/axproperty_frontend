import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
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

const AddOffDays = () => {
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
      offDayType: "",
      everyDays: [],
      customDays: [],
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

        if (values.offDayType === "custom" && values.customDays.length > 0) {
          payload.offDays = {
            type: "custom",
            customDays: values.customDays,
          };
        } else if (
          values.offDayType === "every" &&
          values.everyDays.length > 0
        ) {
          payload.offDays = {
            type: "every",
            days: values.everyDays,
          };
        } else {
          payload.offDays = "default";
        }

        const { data } = await API_AXIOS.post(Apis.addsetOffDays, payload);
        toast.success(data?.message || " ");

        resetForm();
        navigate("/HrManagement/offDays");
        if (refetch) refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (values.offDayType === "custom" && values.customDays.length === 0) {
      setFieldValue("customDays", [{ week: "", day: "" }]);
    }
  }, [values.offDayType]);

  const getOffDayTypeOptions = () => {
    if (values.users.length > 0) {
      return [
        { value: "default", label: "Default From Department" },
        { value: "every", label: "Every" },
        { value: "custom", label: "Custom" },
      ];
    }
    return [
      { value: "every", label: "Every" },
      { value: "custom", label: "Custom" },
    ];
  };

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
          <CommonHeader title={"Off Days"} />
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
                          users.find((user) => user._id === userId)?.name || " "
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
                name="offDayType"
                value={values.offDayType}
                handleChange={handleChange}
                label="Off Day Type"
                items={getOffDayTypeOptions()}
              />

              {/* {errors?.startTime && touched?.startTime ? (
                <Box sx={{ color: "red" }}>{errors?.startTime}</Box>
              ) : null} */}
            </Grid>
            {values.offDayType === "every" && (
              <Grid item xs={12} sm={6} md={6}>
                <Typography
                  sx={{
                    fontSize: 16,
                    mb: 0,
                    fontWeight: 600,
                    color: "#000000",
                  }}
                >
                  Select Days
                </Typography>
                <Select
                  multiple
                  fullWidth
                  value={values.everyDays}
                  onChange={(e) => setFieldValue("everyDays", e.target.value)}
                  input={
                    <OutlinedInput
                      sx={{
                        padding: "4px 8px",
                        width: "100%",
                        "& .MuiSelect-select": {
                          padding: "4px 8px !important",
                        },
                      }}
                    />
                  }
                  renderValue={(selected) => selected.join(", ")}
                >
                  {[
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ].map((day) => (
                    <MenuItem key={day} value={day}>
                      {day}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
            )}
            {values.offDayType === "custom" && (
              <>
                {values.customDays.map((item, index) => (
                  <Grid
                    container
                    spacing={2}
                    key={index}
                    alignItems="center"
                    sx={{ mt: 1, ml: 2 }}
                    xs={12}
                    sm={12}
                    md={12}
                  >
                    <Grid item xs={2} sm={2} md={2}>
                      <Select
                        fullWidth
                        value={item.week}
                        onChange={(e) => {
                          const updated = [...values.customDays];
                          updated[index].week = e.target.value;
                          setFieldValue("customDays", updated);
                        }}
                        input={
                          <OutlinedInput
                            sx={{
                              padding: "4px 8px",
                              width: "100%",
                              "& .MuiSelect-select": {
                                padding: "4px 8px !important",
                              },
                            }}
                          />
                        }
                      >
                        {["1st", "2nd", "3rd", "4th", "Last"].map((week) => (
                          <MenuItem key={week} value={week}>
                            {week}
                          </MenuItem>
                        ))}
                      </Select>
                    </Grid>
                    <Grid item xs={2} sm={3} md={3}>
                      <Select
                        fullWidth
                        value={item.day}
                        onChange={(e) => {
                          const updated = [...values.customDays];
                          updated[index].day = e.target.value;
                          setFieldValue("customDays", updated);
                        }}
                        input={
                          <OutlinedInput
                            sx={{
                              padding: "4px 8px",
                              width: "100%",
                              "& .MuiSelect-select": {
                                padding: "4px 8px !important",
                              },
                            }}
                          />
                        }
                      >
                        {[
                          "Sunday",
                          "Monday",
                          "Tuesday",
                          "Wednesday",
                          "Thursday",
                          "Friday",
                          "Saturday",
                        ].map((day) => (
                          <MenuItem key={day} value={day}>
                            {day}
                          </MenuItem>
                        ))}
                      </Select>
                    </Grid>
                    <Grid
                      item
                      xs={2}
                      sm={4}
                      md={4}
                      sx={{ display: "flex", gap: 1 }}
                    >
                      <Button
                        onClick={() => {
                          const updated = values.customDays.filter(
                            (_, i) => i !== index
                          );
                          setFieldValue("customDays", updated);
                        }}
                        disabled={values.customDays.length === 1}
                      >
                        ❌
                      </Button>
                      {index === values.customDays.length - 1 && (
                        <Button
                          onClick={() => {
                            setFieldValue("customDays", [
                              ...values.customDays,
                              { week: "", day: "" },
                            ]);
                          }}
                        >
                          ➕
                        </Button>
                      )}
                    </Grid>
                  </Grid>
                ))}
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

export default AddOffDays;
