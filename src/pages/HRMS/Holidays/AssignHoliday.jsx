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

const holidayOptions = [
  { label: "Eid", value: "eid" },
  { label: "Holi", value: "holi" },
  { label: "Diwali", value: "diwali" },
];

const AssignHoliday = () => {
  const [changedHolidays, setChangedHolidays] = useState([]);
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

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
        setRows(data.data);
      } else {
        setRows((prev) => [...prev, ...data.data]);
      }
      setHasMore(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getUsers();
  }, [page, inputValue, hasMore]);

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue) => {
        setInputValue(newValue);
        setPage(1);
        setRows([]);
        setHasMore(true);
      }, 1000),
    []
  );

  const handleInputChange = (newValue) => {
    debouncedHandleInputChange(newValue);
  };

  const handleMenuScrollToBottom = () => {
    if (hasMore && !loading) {
      setPage((prev) => prev + 1);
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
    onSubmit: (values) => {
      const finalPayload = {
        ...values,
        customHolidays: changedHolidays.map((holiday) => ({
          ...holiday,
          startDate: dayjs(holiday.startDate).format("YYYY-MM-DD"),
          endDate: dayjs(holiday.endDate).format("YYYY-MM-DD"),
        })),
      };
      console.log("Submitting:", finalPayload);
      // API call here
    },
  });

  const handleAddHoliday = () => {
    const { changedHolidays } = formik.values;
    if (!changedHolidays) return;

    const holidayLabel =
      holidayOptions.find((opt) => opt.value === changedHolidays)?.label || "";

    setChangedHolidays((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: holidayLabel,
        startDate: null,
        endDate: null,
      },
    ]);
    formik.setFieldValue("customHolidays", []);
  };

  const handleDeleteHoliday = (id) => {
    setChangedHolidays((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDateChange = (id, key, value) => {
    setChangedHolidays((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    );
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
        <Grid item xs={12} sm={6}>
          <DropDown
            name="users"
            value={formik.values.users}
            placeholder="Search or select users"
            isMulti
            isDisabled={formik.values.departments.length > 0}
            options={rows || []}
            onInputChange={handleInputChange}
            onMenuScrollToBottom={handleMenuScrollToBottom}
            isLoading={loading}
            onChange={(selectedOptions) => {
              formik.setFieldValue("users", selectedOptions);
            }}
            getOptionLabel={(option) => option?.name}
            getOptionValue={(option) => option?._id}
          />

          {formik.errors.users && formik.touched.users && (
            <Box sx={{ color: "red" }}>{formik.errors.users}</Box>
          )}
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography fontWeight={600}>Select Departments</Typography>
          <TextField
            fullWidth
            select
            name="departments"
            value={formik.values.departments}
            onChange={formik.handleChange}
            disabled={formik.values.users !== ""}
            sx={{ backgroundColor: "#FCFAF5" }}
          >
            <MenuItem value="">Select</MenuItem>
            <MenuItem value="hr">HR</MenuItem>
            <MenuItem value="dev">Development</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12}>
          <Typography fontWeight={600}>Exclude Holidays</Typography>
          <TextField
            fullWidth
            select
            name="excludedHolidays"
            value={formik.values.excludedHolidays}
            onChange={formik.handleChange}
            SelectProps={{ multiple: true }}
            sx={{ backgroundColor: "#FCFAF5" }}
          >
            {holidayOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12}>
          <Typography fontWeight={600}>Change Holidays</Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              fullWidth
              select
              name="changeHoliday"
              value={formik.values.changeHoliday}
              onChange={formik.handleChange}
              sx={{ backgroundColor: "#FCFAF5" }}
            >
              <MenuItem value="">Select</MenuItem>
              {holidayOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
            <Button variant="contained" onClick={handleAddHoliday}>
              Add
            </Button>
          </Box>
        </Grid>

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
                onChange={(val) => handleDateChange(holiday.id, "endDate", val)}
              />
              <IconButton onClick={() => handleDeleteHoliday(holiday.id)}>
                <Delete />
              </IconButton>
            </Box>
          ))}
        </Grid>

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
