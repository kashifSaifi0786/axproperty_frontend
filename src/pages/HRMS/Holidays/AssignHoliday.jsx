import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  MenuItem,
  Button,
  IconButton,
  TextField,
  debounce,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { useFormik } from "formik";
import { Delete } from "@mui/icons-material";
import dayjs from "dayjs";
import { BackBox } from "../../../components/HrManagements/BackBox";
import Apis from "../../../utils/apis";
import { API_AXIOS } from "../../../http/interceptor";
import DropDown from "../../../components/DropDown";
import { HolidayAssignmentSchema } from "../../../utils/validation";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AssignHoliday = () => {
  const navigate = useNavigate();
  const [changedHolidays, setChangedHolidays] = useState([]);
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  // users
  const [inputValue, setInputValue] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  // departments
  const [inputValueDptm, setInputValueDptm] = useState("");
  const [pageDptm, setPageDptm] = useState(1);
  const [hasMoreDptm, setHasMoreDptm] = useState(true);
  const [loadingDptm, setLoadingDptm] = useState(false);
  // holidays
  const [inputValueHoliday, setInputValueHoliday] = useState("");
  const [pageHoliday, setPageHoliday] = useState(1);
  const [hasMoreHoliday, setHasMoreHoliday] = useState(true);
  const [loadingHoliday, setLoadingHoliday] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [deptRes, holidayRes] = await Promise.all([
          API_AXIOS.get(Apis.getDepartments),
          API_AXIOS.get(Apis.getHolidays),
        ]);

        setDepartments(deptRes.data?.data || []);
        setHolidays(holidayRes.data?.data || []);
        console.log({
          departments: deptRes,
          holidays: holidayRes,
        });
      } catch (err) {
        console.error("Fetching error:", err);
      }
    };

    fetchInitialData();
  }, []);

  const getUsers = async () => {
    if (!hasMore) return;
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.hrmsUser}`, {
        params: {
          page,
          status: "approved",
          search: inputValue,
        },
      });
      console.log("data", data);
      if (page === 1) {
        setUsers(data.data);
      } else {
        setUsers((prev) => [...prev, ...data.data]);
      }
      setHasMore(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };
  const getDepartments = async () => {
    if (!hasMoreDptm) return;
    setLoadingDptm(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getDepartments}`, {
        params: {
          page,
          search: inputValueDptm,
        },
      });
      console.log("departments", data);
      if (page === 1) {
        setDepartments(data.data);
      } else {
        setDepartments((prev) => [...prev, ...data.data]);
      }
      setHasMoreDptm(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingDptm(false);
    }
  };

  const getHolidays = async () => {
    if (!hasMoreHoliday) return;
    setLoadingHoliday(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getHolidays}`, {
        params: {
          page,
          search: inputValueHoliday,
        },
      });
      console.log("holidays", data);
      if (page === 1) {
        setHolidays(data.data);
      } else {
        setHolidays((prev) => [...prev, ...data.data]);
      }
      setHasMoreHoliday(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingHoliday(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, [page, inputValue, hasMore]);

  useEffect(() => {
    getHolidays();
  }, [pageHoliday, inputValueHoliday, hasMoreHoliday]);

  useEffect(() => {
    getDepartments();
  }, [pageDptm, inputValueDptm, hasMoreDptm]);

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue, forProperty) => {
        if (forProperty === "users") {
          setInputValue(newValue);
          setPage(1);
          setUsers([]);
          setHasMore(true);
        } else if (forProperty === "departments") {
          setInputValueDptm(newValue);
          setPageDptm(1);
          setDepartments([]);
          setHasMoreDptm(true);
        } else if (forProperty === "holidays") {
          setInputValueHoliday(newValue);
          setPageHoliday(1);
          setHolidays([]);
          setHasMoreHoliday(true);
        }
      }, 1000),
    []
  );

  const handleInputChange = (newValue, forProperty) => {
    debouncedHandleInputChange(newValue, forProperty);
  };

  const handleMenuScrollToBottom = (forProperty) => {
    if (forProperty === "users") {
      if (hasMore && !loading) {
        setPage((prev) => prev + 1);
      }
    } else if (forProperty === "departments") {
      if (hasMoreDptm && !loadingDptm) {
        setPageDptm((prev) => prev + 1);
      }
    } else if (forProperty === "holidays") {
      if (hasMoreHoliday && !loadingHoliday) {
        setPageHoliday((prev) => prev + 1);
      }
    }
  };

  const formik = useFormik({
    initialValues: {
      users: [],
      departments: [],
      excludedHolidays: [],
      customHolidays: [],
    },
    validationSchema: HolidayAssignmentSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setSubmitLoading(true);
        const finalPayload = {
          users: values.users.map((u) => u._id),
          departments: values.departments.map((d) => d._id),
          excludedHolidays: values.excludedHolidays.map((h) => h._id),
          customHolidays: changedHolidays.map((h) => ({
            holiday: h.holiday,
            changedStartDate: dayjs(h.startDate).format("YYYY-MM-DD"),
            changedEndDate: dayjs(h.endDate).format("YYYY-MM-DD"),
          })),
        };

        const { data } = await API_AXIOS.post(
          Apis.assignHolidays,
          finalPayload
        );
        toast.success(data?.message || "Holiday assigned succesfully");
        resetForm();
        navigate("/HrManagement/holidays");
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setSubmitLoading(false);
      }
    },
  });

  const handleDeleteHoliday = (id) => {
    setChangedHolidays((prev) => prev.filter((item) => item.id !== id));
    formik.setFieldValue(
      "customHolidays",
      formik.values.customHolidays.filter((item) => item.holiday !== id)
    );
  };

  const handleDateChange = (id, key, value) => {
    setChangedHolidays((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      );

      formik.setFieldValue(
        "customHolidays",
        updated.map(({ id, name, ...rest }) => rest)
      );

      return updated;
    });
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Box
      sx={{ width: "100%", marginTop: "1rem", paddingX: "5%" }}
      component="form"
      onSubmit={formik.handleSubmit}
    >
      <BackBox onClick={handleBack} />
      <Typography variant="h6" fontWeight="bold" mb={3}>
        Assign Holidays
      </Typography>

      <Grid container spacing={2}>
        <Grid
          item
          container
          xs={12}
          spacing={2}
          alignItems="center"
          justifyContent="center"
        >
          <Grid item xs={12} sm={5.5}>
            <Typography fontWeight={600}>Select Users</Typography>
            <DropDown
              name="users"
              value={formik.values.users}
              placeholder="Search or select users"
              isMulti
              isDisabled={formik.values.departments.length > 0}
              options={users.filter(
                (option) =>
                  !formik.values.users.some((u) => u._id === option._id)
              )}
              onInputChange={(v) => handleInputChange(v, "users")}
              onMenuScrollToBottom={(v) => handleMenuScrollToBottom("users")}
              isLoading={loading}
              onChange={(selectedOptions) =>
                formik.setFieldValue("users", selectedOptions)
              }
              getOptionLabel={(option) => option?.name}
              getOptionValue={(option) => option?._id}
            />
            {formik.errors.users && formik.touched.users && (
              <Box sx={{ color: "red" }}>{formik.errors.users}</Box>
            )}
          </Grid>

          <Grid item xs={12} sm={1} sx={{ textAlign: "center" }}>
            <Typography fontWeight={600}>OR</Typography>
          </Grid>

          <Grid item xs={12} sm={5.5}>
            <Typography fontWeight={600}>Select Departments</Typography>
            <DropDown
              name="departments"
              value={formik.values.departments}
              placeholder="Search or select departments"
              isMulti
              isDisabled={formik.values.users.length > 0}
              options={departments.filter(
                (option) =>
                  !formik.values.departments.some((d) => d._id === option._id)
              )}
              onInputChange={(v) => handleInputChange(v, "departments")}
              onMenuScrollToBottom={(v) =>
                handleMenuScrollToBottom("departments")
              }
              isLoading={loadingDptm}
              onChange={(selectedOptions) =>
                formik.setFieldValue("departments", selectedOptions)
              }
              getOptionLabel={(option) => option?.name}
              getOptionValue={(option) => option?._id}
            />
            {formik.errors.departments && formik.touched.departments && (
              <Box sx={{ color: "red" }}>{formik.errors.departments}</Box>
            )}
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Typography fontWeight={600}>Exclude Holidays</Typography>
          <DropDown
            name="excludedHolidays"
            value={formik.values.excludedHolidays}
            placeholder="Search or select Holidays"
            isMulti
            options={holidays.filter(
              (option) =>
                // Exclude if it's in customHolidays
                !formik.values.customHolidays.some(
                  (c) => c.holiday === option._id
                ) &&
                // Also exclude if already selected in excludedHolidays
                !formik.values.excludedHolidays.some(
                  (e) => e._id === option._id
                )
            )}
            onInputChange={(v) => handleInputChange(v, "holidays")}
            onMenuScrollToBottom={() => handleMenuScrollToBottom("holidays")}
            isLoading={loadingHoliday}
            onChange={(selectedOptions) => {
              formik.setFieldValue("excludedHolidays", selectedOptions);
            }}
            getOptionLabel={(option) => option?.name}
            getOptionValue={(option) => option?._id}
          />

          {formik.errors.excludedHolidays &&
            formik.touched.excludedHolidays && (
              <Box sx={{ color: "red" }}>{formik.errors.excludedHolidays}</Box>
            )}
        </Grid>
        {/* custom holidays */}
        <Grid item xs={12}>
          <Typography fontWeight={600}>Change Holidays</Typography>
          <DropDown
            name="customHolidays"
            value={formik.values.customHolidays.map((h) => {
              return holidays.find((opt) => opt._id === h.holiday) || {};
            })}
            placeholder="Search or select Holidays"
            isMulti
            options={holidays.filter(
              (option) =>
                // Exclude if it's in excludedHolidays
                !formik.values.excludedHolidays.some(
                  (e) => e._id === option._id
                ) &&
                // Also exclude if already selected in customHolidays
                !formik.values.customHolidays.some(
                  (c) => c.holiday === option._id
                )
            )}
            onChange={(selectedOptions) => {
              const selectedHolidays = selectedOptions.map((opt) => ({
                id: opt._id,
                holiday: opt._id,
                name: opt.name,
                startDate: null,
                endDate: null,
              }));

              formik.setFieldValue(
                "customHolidays",
                selectedHolidays.map(({ id, name, ...rest }) => rest)
              );
              setChangedHolidays(selectedHolidays);
            }}
            onInputChange={(v) => handleInputChange(v, "holidays")}
            onMenuScrollToBottom={() => handleMenuScrollToBottom("holidays")}
            isLoading={loadingHoliday}
            getOptionLabel={(option) => option?.name}
            getOptionValue={(option) => option?._id}
          />

          {formik.errors.customHolidays && formik.touched.customHolidays && (
            <Box sx={{ color: "red" }}>{formik.errors.customHolidays}</Box>
          )}
        </Grid>

        {changedHolidays.length > 0 && (
          <Grid item xs={12}>
            <Typography fontWeight={600} mt={2}>
              Changed Holidays
            </Typography>
            {changedHolidays.map((holiday) => (
              <Box
                key={holiday.id}
                sx={{
                  display: "flex",
                  gap: 2,
                  mt: 1,
                  alignItems: "center",
                }}
              >
                <TextField
                  label="Holiday"
                  value={holiday.name}
                  disabled
                  sx={{ width: "25%" }}
                />
                <DatePicker
                  label="Start Date"
                  value={holiday.startDate}
                  onChange={(val) =>
                    handleDateChange(holiday.id, "startDate", val)
                  }
                />
                <DatePicker
                  label="End Date"
                  value={holiday.endDate}
                  onChange={(val) =>
                    handleDateChange(holiday.id, "endDate", val)
                  }
                />
                <IconButton onClick={() => handleDeleteHoliday(holiday.id)}>
                  <Delete />
                </IconButton>
              </Box>
            ))}
          </Grid>
        )}

        <Grid item xs={12}>
          <Button
            variant="contained"
            type="submit"
            sx={{
              background: "#FEC85C",
              color: "#000",
              borderRadius: 2,
              mt: 3,
              px: 5,
              "&:hover": { background: "#f5b932" },
            }}
          >
            Submit
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AssignHoliday;
