import {
  Box,
  Button,
  debounce,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import { useFormik } from "formik";
import LoadButton from "../../LoadButton";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs"; // Required to format ISO string
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { HolidaySchema } from "../../../utils/validation";
import CustomTextInput from "../CustomInput";
import DropDown from "../../DropDown";
import { Delete } from "@mui/icons-material";

const EditAssignedHoliday = ({
  handleClose,
  buttonColor,
  id,
  refetch,
  holidayListType,
}) => {
  const [initialLoading, setInitialLoading] = useState(false);
  const [initialUserData, setInitialUserData] = useState(null);
  const [initialDeprtData, setInitialDeprtData] = useState(null);
  const [changedHolidays, setChangedHolidays] = useState([]);
  // excluded holidays
  const [page, setPage] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [excludedHolidayOptions, setExcludedHolidayOptions] = useState([]);

  // custom holidays
  const [customHolidayOptions, setCustomHolidayOptions] = useState([]);
  const [inputValueHoliday, setInputValueHoliday] = useState("");
  const [pageHoliday, setPageHoliday] = useState(1);
  const [hasMoreHoliday, setHasMoreHoliday] = useState(true);
  const [loadingHoliday, setLoadingHoliday] = useState(false);

  console.log({ id, holidayListType });

  const getHolidayDetails = async () => {
    setInitialLoading(true);
    try {
      console.log({ holidayListType });

      const endpoint =
        holidayListType === "users"
          ? Apis.getUsersHoliday
          : Apis.getDepartmentsHoliday;
      const { data } = await API_AXIOS.get(`${endpoint}/${id}`);

      console.log({ HolidayDetails: data });

      if (holidayListType === "users") {
        setInitialDeprtData(null);
        setInitialUserData({
          name: data?.name || "",
          excludedHolidays: [
            ...(data?.user?.excludedHolidays || []),
            ...(data?.department?.excludedHolidays || []),
          ],
          customHolidays: [
            ...(data?.user?.customHolidays.map((h) => ({
              holiday: h.holiday?._id,
              id: h.holiday?._id,
              name: h.holiday?.name,
              startDate: h.changedStartDate ?? h.startDate,
              endDate: h.changedEndDate ?? h.endDate,
            })) || []),
            ...(data?.department?.customHolidays.map((h) => ({
              holiday: h.holiday?._id,
              id: h.holiday?._id,
              name: h.holiday?.name,
              startDate: h.changedStartDate ?? h.startDate,
              endDate: h.changedEndDate ?? h.endDate,
            })) || []),
          ],
        });
      } else {
        setInitialUserData(null);
        setInitialDeprtData({
          name: data?.data?.name || "",
          excludedHolidays: [...(data?.data?.excludedHolidays || [])],
          customHolidays: [
            ...(data?.data?.customHolidays.map((h) => ({
              holiday: h.holiday?._id,
              id: h.holiday?._id,
              name: h.holiday?.name,
              startDate: h.changedStartDate ?? h.startDate,
              endDate: h.changedEndDate ?? h.endDate,
            })) || []),
          ],
        });
      }
      setInitialLoading(false);
    } catch (error) {
      setInitialLoading(false);
      toast.error("Failed to fetch holiday data");
    }
  };

  const getHolidays = async (type = "excluded") => {
    if (type === "excluded" && !hasMore) return;
    if (type === "custom" && !hasMoreHoliday) return;

    if (type === "excluded") setLoading(true);
    else setLoadingHoliday(true);

    try {
      const { data } = await API_AXIOS.get(`${Apis.getHolidays}`, {
        params: {
          page: type === "excluded" ? page : pageHoliday,
          search: type === "excluded" ? inputValue : inputValueHoliday,
        },
      });

      const newOptions = data.data;

      if (type === "excluded") {
        if (page === 1) setExcludedHolidayOptions(newOptions);
        else setExcludedHolidayOptions((prev) => [...prev, ...newOptions]);

        setHasMore(page < data.pagination.totalPage);
      } else {
        if (pageHoliday === 1) setCustomHolidayOptions(newOptions);
        else setCustomHolidayOptions((prev) => [...prev, ...newOptions]);

        setHasMoreHoliday(pageHoliday < data.pagination.totalPage);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }

    if (type === "excluded") setLoading(false);
    else setLoadingHoliday(false);
  };

  useEffect(() => {
    if (id && holidayListType) getHolidayDetails();
  }, [id]);

  useEffect(() => {
    getHolidays("excluded");
  }, [page, inputValue]);

  useEffect(() => {
    getHolidays("custom");
  }, [pageHoliday, inputValueHoliday]);

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue, forProperty) => {
        if (forProperty === "exclHolidays") {
          setInputValue(newValue);
          setPage(1);
          setExcludedHolidayOptions([]);
          setHasMore(true);
        } else if (forProperty === "custHolidays") {
          setInputValueHoliday(newValue);
          setPageHoliday(1);
          setCustomHolidayOptions([]);
          setHasMoreHoliday(true);
        }
      }, 1000),
    []
  );

  const handleInputChange = (newValue, forProperty) => {
    debouncedHandleInputChange(newValue, forProperty);
  };

  const handleMenuScrollToBottom = (forProperty) => {
    if (forProperty === "exclHolidays") {
      if (hasMore && !loading) {
        setPage((prev) => prev + 1);
      }
    } else if (forProperty === "custHolidays") {
      if (hasMoreHoliday && !loadingHoliday) {
        setPageHoliday((prev) => prev + 1);
      }
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues:
      holidayListType === "users"
        ? initialUserData || {
            name: "",
            customHolidays: [],
            excludedHolidays: [],
          }
        : initialDeprtData || {
            name: "",
            customHolidays: [],
            excludedHolidays: [],
          },
    // validationSchema: HolidaySchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const payload = {
          name: values.name,
          startDate: dayjs(values.startDate).format("YYYY-MM-DD"),
          endDate: dayjs(values.endDate).format("YYYY-MM-DD"),
        };

        const { data } = await API_AXIOS.put(
          `${Apis.getHolidays}/${id}`,
          payload
        );

        toast.success(data?.message || "Holiday updated successfully");
        resetForm();
        handleClose();

        if (refetch) refetch();
      } catch (error) {
        console.error("Reschedule error:", error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const { values, handleChange, handleSubmit, setFieldValue, errors, touched } =
    formik;

  const handleDeleteHoliday = (id) => {
    setChangedHolidays((prev) => prev.filter((item) => item.id !== id));
    setFieldValue(
      "customHolidays",
      values.customHolidays.filter((item) => item.holiday !== id)
    );
  };

  const handleDateChange = (id, key, value) => {
    setChangedHolidays((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      );

      setFieldValue(
        "customHolidays",
        updated.map(({ id, name, ...rest }) => rest)
      );

      return updated;
    });
  };

  if (initialLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minWidth: { md: 400 },
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: 16,
            mb: 0,
            fontWeight: 600,
            color: "#000000",
          }}
        >
          Loading Data...
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        pt: 1,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: { md: 400 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: 20, mb: 1, fontWeight: 600, color: "#000" }}
        >
          Update {holidayListType === "users" ? "User" : "Department"} Holiday
        </Typography>
        <Button
          onClick={handleClose}
          color="error"
          variant="contained"
          size="small"
        >
          Close
        </Button>
      </Box>

      <Grid container rowSpacing={3} columnSpacing={4} mt={1}>
        <Grid item xs={12} sm={6} md={6}>
          <Typography
            sx={{
              fontSize: 16,
              mb: 0,
              fontWeight: 600,
              color: "#000000",
            }}
          >
            User Name :
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
              mb: 0,
              fontWeight: 400,
              color: "#000000",
            }}
          >
            {values?.name}
          </Typography>
        </Grid>
      </Grid>

      <Grid item xs={12}>
        <Typography fontWeight={600}>Exclude Holidays</Typography>
        <DropDown
          name="excludedHolidays"
          value={formik.values.excludedHolidays}
          placeholder="Search or select Holidays"
          isMulti
          options={excludedHolidayOptions.filter(
            (option) =>
              // Exclude if it's in customHolidays
              !formik.values.customHolidays.some(
                (c) => c.holiday === option._id
              ) &&
              // Also exclude if already selected in excludedHolidays
              !formik.values.excludedHolidays.some((e) => e._id === option._id)
          )}
          onInputChange={(v) => handleInputChange(v, "exclHolidays")}
          onMenuScrollToBottom={() => handleMenuScrollToBottom("exclHolidays")}
          isLoading={loading}
          onChange={(selectedOptions) => {
            formik.setFieldValue("excludedHolidays", selectedOptions);
          }}
          getOptionLabel={(option) => option?.name}
          getOptionValue={(option) => option?._id}
        />

        {formik.errors.excludedHolidays && formik.touched.excludedHolidays && (
          <Box sx={{ color: "red" }}>{formik.errors.excludedHolidays}</Box>
        )}
      </Grid>
      {/* custom holidays */}
      <Grid item xs={12}>
        <Typography fontWeight={600}>Change Holidays</Typography>
        <DropDown
          name="customHolidays"
          value={formik.values.customHolidays.map((h) => {
            return (
              customHolidayOptions.find((opt) => opt._id === h.holiday) || {}
            );
          })}
          placeholder="Search or select Holidays"
          isMulti
          options={customHolidayOptions.filter(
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
          onInputChange={(v) => handleInputChange(v, "custHolidays")}
          onMenuScrollToBottom={() => handleMenuScrollToBottom("custHolidays")}
          isLoading={loadingHoliday}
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
                onChange={(val) => handleDateChange(holiday.id, "endDate", val)}
              />
              <IconButton onClick={() => handleDeleteHoliday(holiday.id)}>
                <Delete />
              </IconButton>
            </Box>
          ))}
        </Grid>
      )}

      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <LoadButton
          loading={loading}
          onClick={handleSubmit}
          color={buttonColor || "custom"}
          variant="contained"
          size="small"
        >
          Submit
        </LoadButton>
      </Box>
    </Box>
  );
};

export default EditAssignedHoliday;
