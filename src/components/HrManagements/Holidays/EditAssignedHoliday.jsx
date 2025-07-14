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
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [initialUserData, setInitialUserData] = useState(null);
  const [initialDeprtData, setInitialDeprtData] = useState(null);
  const [initialExcludedHolidays, setInitialExcludedHolidays] = useState([]);
  const [initialCustomHolidays, setInitialCustomHolidays] = useState([]);
  const [changedHolidays, setChangedHolidays] = useState([]);
  // excluded holidays
  const [pageExcluded, setPageExcluded] = useState(1);
  const [inputValueExcluded, setInputValueExcluded] = useState("");
  const [hasMoreExcluded, setHasMoreExcluded] = useState(true);
  const [loadingExcluded, setLoadingExcluded] = useState(false);
  const [excludedHolidayOptions, setExcludedHolidayOptions] = useState([]);

  // custom holidays
  const [customHolidayOptions, setCustomHolidayOptions] = useState([]);
  const [inputValueCustom, setInputValueCustom] = useState("");
  const [pageCustom, setPageCustom] = useState(1);
  const [hasMoreCustom, setHasMoreCustom] = useState(true);
  const [loadingCustom, setLoadingCustom] = useState(false);

  const normalizeCustomHolidays = (customHolidays = []) =>
    customHolidays.map((h) => ({
      holiday: h.holiday?._id,
      id: h.holiday?._id,
      name: h.holiday?.name,
      startDate: h.changedStartDate
        ? dayjs(h.changedStartDate)
        : h.holiday?.startDate
        ? dayjs(h.holiday?.startDate)
        : null,
      endDate: h.changedEndDate
        ? dayjs(h.changedEndDate)
        : h.holiday?.endDate
        ? dayjs(h.holiday?.endDate)
        : null,
    }));

  const getHolidayDetails = async () => {
    setInitialLoading(true);
    try {
      const endpoint =
        holidayListType === "users"
          ? Apis.getUsersHoliday
          : Apis.getDepartmentsHoliday;
      const { data } = await API_AXIOS.get(`${endpoint}/${id}`);
      console.log("holidays", data);

      if (holidayListType === "users") {
        setInitialDeprtData(null);
        setInitialUserData({
          name: data?.name || "",
          excludedHolidays: [
            ...(data?.user?.excludedHolidays || []),
            ...(data?.department?.excludedHolidays || []),
          ],
          customHolidays: [
            ...(normalizeCustomHolidays(data?.user?.customHolidays) || []),
            ...(normalizeCustomHolidays(data?.department?.customHolidays) ||
              []),
          ],
        });
        setChangedHolidays([
          ...normalizeCustomHolidays(data?.user?.customHolidays),
          ...normalizeCustomHolidays(data?.department?.customHolidays),
        ]);
        // set initial excl and custom holidays
        const initialExcluded = [
          ...(data?.user?.excludedHolidays || []).map((h) => h._id.toString()),
          ...(data?.department?.excludedHolidays || []).map((h) =>
            h._id.toString()
          ),
        ];
        const initialCustom = [
          ...(data?.user?.customHolidays || []).map((h) =>
            h?.holiday?._id.toString()
          ),
          ...(data?.department?.customHolidays || []).map((h) =>
            h?.holiday?._id.toString()
          ),
        ];
        setInitialExcludedHolidays(initialExcluded);
        setInitialCustomHolidays(initialCustom);
      } else {
        setInitialUserData(null);
        setInitialDeprtData({
          name: data?.data?.name || "",
          excludedHolidays: [...(data?.data?.excludedHolidays || [])],
          customHolidays: normalizeCustomHolidays(data?.data?.customHolidays),
        });
        setChangedHolidays([
          ...normalizeCustomHolidays(data?.data?.customHolidays),
        ]);
        // set initial excl and custom holidays
        const initialExcluded = (data?.data?.excludedHolidays || []).map(
          (holiday) => holiday._id.toString()
        );
        const initialCustom = (data?.data?.customHolidays || []).map(
          (holiday) => holiday.holiday._id.toString()
        );
        setInitialExcludedHolidays(initialExcluded);
        setInitialCustomHolidays(initialCustom);
      }
      setInitialLoading(false);
    } catch (error) {
      console.log(error);

      setInitialLoading(false);
      toast.error("Failed to fetch holiday data");
    }
  };

  const fetchExcludedHolidayOptions = async () => {
    if (!hasMoreExcluded || loadingExcluded) return;

    setLoadingExcluded(true);
    try {
      const { data } = await API_AXIOS.get(Apis.getHolidays, {
        params: { pageExcluded: pageExcluded, search: inputValueExcluded },
      });

      const fetched = data?.data || [];
      setExcludedHolidayOptions((prev) =>
        pageExcluded === 1 ? fetched : [...prev, ...fetched]
      );
      setHasMoreExcluded(pageExcluded < data.pagination.totalPage);
    } catch (err) {
      console.error("Error fetching excluded holidays", err);
    } finally {
      setLoadingExcluded(false);
    }
  };

  const fetchCustomHolidayOptions = async () => {
    if (!hasMoreCustom || loadingCustom) return;

    setLoadingCustom(true);
    try {
      const { data } = await API_AXIOS.get(Apis.getHolidays, {
        params: { pageExcluded: pageCustom, search: inputValueCustom },
      });

      const fetched = data?.data || [];
      setCustomHolidayOptions((prev) =>
        pageCustom === 1 ? fetched : [...prev, ...fetched]
      );
      setHasMoreCustom(pageCustom < data.pagination.totalPage);
    } catch (err) {
      console.error("Error fetching custom holidays", err);
    } finally {
      setLoadingCustom(false);
    }
  };

  useEffect(() => {
    if (id && holidayListType) getHolidayDetails();
  }, [id]);

  useEffect(() => {
    fetchExcludedHolidayOptions();
  }, [pageExcluded, inputValueExcluded, hasMoreExcluded]);

  useEffect(() => {
    fetchCustomHolidayOptions();
  }, [pageExcluded, inputValueCustom, hasMoreCustom]);

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue, forProperty) => {
        if (forProperty === "exclHolidays") {
          setInputValueExcluded(newValue);
          setPageExcluded(1);
          setExcludedHolidayOptions([]);
          setHasMoreExcluded(true);
        } else if (forProperty === "custHolidays") {
          setInputValueCustom(newValue);
          setPageCustom(1);
          setCustomHolidayOptions([]);
          setHasMoreCustom(true);
        }
      }, 500),
    []
  );

  const handleInputChange = (newValue, forProperty) => {
    debouncedHandleInputChange(newValue, forProperty);
  };

  const handleMenuScrollToBottom = (forProperty) => {
    if (forProperty === " ") {
      if (hasMoreExcluded && !loadingExcluded) {
        setPageExcluded((prev) => prev + 1);
      }
    } else if (forProperty === "custHolidays") {
      if (hasMoreCustom && !loadingCustom) {
        setPageCustom((prev) => prev + 1);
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
      const { customHolidays, excludedHolidays } = values;
      try {
        setLoading(true);
        let payload;

        const removedExcludedHolidays = initialExcludedHolidays.filter(
          (initId) =>
            !excludedHolidays.some((h) => h._id?.toString() === initId)
        );

        const removedCustomHolidays = initialCustomHolidays.filter(
          (initId) =>
            !customHolidays.some((h) => h.holiday?.toString() === initId)
        );
        if (holidayListType === "users") {
          payload = {
            users: [id],
            customHolidays,
            excludedHolidays,
            removeExcludedHolidays: removedExcludedHolidays,
            removeCustomHolidays: removedCustomHolidays,
          };
        } else {
          payload = {
            departments: [id],
            customHolidays,
            excludedHolidays,
            removeExcludedHolidays: removedExcludedHolidays,
            removeCustomHolidays: removedCustomHolidays,
          };
        }

        console.log({
          initialExcludedHolidays,
          initialCustomHolidays,
          payload,
        });

        const { data } = await API_AXIOS.post(
          `${Apis.assignHolidays}`,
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
          Loading holiday details...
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
              !formik.values.customHolidays.some(
                (custom) => custom.holiday === option._id
              ) &&
              !formik.values.excludedHolidays.some(
                (excluded) => excluded._id === option._id
              )
          )}
          onInputChange={(v) => handleInputChange(v, "exclHolidays")}
          onMenuScrollToBottom={() => handleMenuScrollToBottom("exclHolidays")}
          isLoading={loadingExcluded}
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
          value={formik.values.customHolidays}
          placeholder="Search or select Holidays"
          isMulti
          options={customHolidayOptions.filter(
            (option) =>
              // Exclude if it's in excludedHolidays
              !formik.values.excludedHolidays.some(
                (e) => e._id === option._id.toString()
              ) &&
              // Also exclude if already selected in customHolidays
              !formik.values.customHolidays.some(
                (c) => c.holiday === option._id.toString()
              )
          )}
          onInputChange={(v) => handleInputChange(v, "custHolidays")}
          onMenuScrollToBottom={() => handleMenuScrollToBottom("custHolidays")}
          isLoading={loadingCustom}
          onChange={(selectedOptions) => {
            console.log({ selectedOptions });

            const merged = selectedOptions.map((opt) => {
              const existing = changedHolidays.find(
                (h) => h.id === opt?._id || opt?.id
              );
              console.log({ existing });

              return {
                id: existing?.id ?? opt._id,
                holiday: existing?.holiday ?? opt._id,
                name: existing?.name ?? opt.name,
                startDate:
                  existing?.startDate ||
                  (opt?.startDate ? dayjs(opt.startDate) : null),
                endDate:
                  existing?.endDate ||
                  (opt?.endDate ? dayjs(opt.endDate) : null),
              };
            });

            setChangedHolidays(merged);

            // Send to formik values too
            formik.setFieldValue("customHolidays", merged);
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
