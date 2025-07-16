import {
  Box,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import LoadButton from "../../LoadButton";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs"; // Required to format ISO string
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  HolidaySchema,
  updateSalaryStatusSchema,
} from "../../../utils/validation";
import CustomTextInput from "../CustomInput";

const UpdateSalaryStatus = ({ handleClose, buttonColor, id, refetch }) => {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const dispatch = useDispatch();
  const [initialData, setInitialData] = useState(null);

  const statusOptions = ["Paid", "Unpaid", "Pending"];
  const paymentMethodOptions = ["WPS", "Cash", "Bank Transfer"];

  const getSalaryDetails = async () => {
    setInitialLoading(true);
    try {
      const {
        data: { data },
      } = await API_AXIOS.get(`${Apis.getSalarySlips}/${id}`);

      setInitialData({
        status: data?.status || "",
        paymentMethod: data?.paymentMethod || "",
      });
    } catch (error) {
      console.log({ error });

      toast.error("Failed to fetch salary data");
    } finally {
      setInitialLoading(false);
    }
  };

  useEffect(() => {
    if (id) getSalaryDetails();
  }, [id]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      status: initialData?.status || "",
      paymentMethod: initialData?.paymentMethod || "",
    },
    validationSchema: updateSalaryStatusSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const payload = {
          status: values.status,
          paymentMethod: values?.paymentMethod || null,
        };

        const { data } = await API_AXIOS.put(
          `${Apis.getSalarySlips}/${id}`,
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
        <CircularProgress />
        <Typography sx={{ mt: 2, fontSize: 14 }}>
          Loading salary details...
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
          Update Salary Status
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
          <TextField
            label="Status"
            name="status"
            select
            fullWidth
            value={values.status}
            onChange={handleChange}
            size="small"
            error={touched.status && Boolean(errors.status)}
            helperText={touched.status && errors.status}
          >
            {statusOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {values.status === "Paid" && (
          <Grid item xs={12} sm={6} md={6}>
            <TextField
              label="Payment Method"
              name="paymentMethod"
              select
              fullWidth
              value={values.paymentMethod}
              onChange={handleChange}
              size="small"
              error={touched.paymentMethod && Boolean(errors.paymentMethod)}
              helperText={touched.paymentMethod && errors.paymentMethod}
            >
              {paymentMethodOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        )}
      </Grid>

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

export default UpdateSalaryStatus;
