import {
  Box,
  Button,
  debounce,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import LoadButton from "../../components/LoadButton";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import DropDown from "../../components/DropDown";
import { toast } from "react-toastify";
import { getProjects } from "../../store/reducers/project";
import { projectsList } from "../../store/services/project";
import * as Yup from "yup";
import BasicDialog from "../../components/BasicDialog";
import UploadCaseFile from "../../components/Booking/UploadCaseFile";

const AddExpenses = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [openUploadFile, setOpenUploadFile] = useState(false);
  const [values, setValues] = useState({
    projectName: "",
    srManager: "",
    formId: "",
    members: [],
  });

  const filterUsers = (value) => {
    if (!Array.isArray(users)) return [];
    return users
      ?.filter((user) =>
        user.role === value ? { _id: user._id, value: user.name } : null
      )
      .map((user) => ({ value: user._id, label: user.name }));
  };

  const getUsers = async () => {
    if (!hasMore) return;
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.hrmsUser}`, {
        params: {
          page,
          status: "approved",
        },
      });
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
  }, [page, search]);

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

  const handleCloseFile = () => {
    // setBookingId("");
    setOpenUploadFile(false);
  };

  return (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: "800", lineHeight: "39.84px" }}
      >
        Expenses
      </Typography>
      <Breadcrumbs />
      <Box
        sx={{
          p: "2.8rem",
          marginTop: "1rem",
          border: "1px solid",
          borderColor: "custom.main",
          borderRadius: 2,
          bgcolor: "#FCFAFA",
          "@media(max-width: 600px)": {
            p: "18px",
          },
        }}
      >
        <Formik
          initialValues={values}
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            let sendData = {
              ...values,
              members: values.members.map((item) => item._id),
            };
            setLoading(true);
            try {
              if (id) {
              } else {
                const { data } = await API_AXIOS.post(Apis.project, sendData);
                toast.success("Project created successfully");
              }
              dispatch(getProjects());
              dispatch(projectsList.util.invalidateTags(["Projects"]));
              navigate("/project");
            } catch (err) {
              toast.error(err?.response?.data || err);
            }
            setLoading(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              {/* <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Expenses Information
                </Grid>
                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    label="Select Expense Category"
                    // placeholder="Select Expense Category"
                    name="projectName"
                    value={values.projectName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.projectName && touched.projectName ? (
                    <Box sx={{ color: "red" }}>{errors.projectName}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    name="srManager"
                    label={"Select Expense Sub Category"}
                    size="small"
                    value={values.srManager}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    items={filterUsers("sr_manager")}
                  />
                  {errors.srManager && touched.srManager ? (
                    <Box sx={{ color: "red" }}>{errors.srManager}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Enter Expense Amount"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Enter VAT %"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="VAT Amount"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Amount Excluded VAT"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Enter Office Name"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Enter Expense Date"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    label="Select Responsible Person"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    label="Select Team"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Upload Receipt"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12}>
                  <LoadButton
                    loading={loading}
                    type="submit"
                    variant="contained"
                    color="custom"
                  >
                    Submit
                  </LoadButton>
                </Grid>
              </Grid> */}
              <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Expenses Information
                </Grid>

                {/* First row with 2 fields */}
                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    label="Select Expense Category"
                    name="projectName"
                    value={values.projectName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.projectName && touched.projectName ? (
                    <Box sx={{ color: "red" }}>{errors.projectName}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    name="srManager"
                    label={"Select Expense Sub Category"}
                    size="small"
                    value={values.srManager}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    items={filterUsers("sr_manager")}
                  />
                  {errors.srManager && touched.srManager ? (
                    <Box sx={{ color: "red" }}>{errors.srManager}</Box>
                  ) : null}
                </Grid>
                <Grid item sm={4} sx={{ display: { xs: "none", sm: "block" } }}>
                  {/* Your content here */}
                </Grid>

                {/* Second row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Expense Amount"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter VAT %"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="VAT Amount"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                {/* Third row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Amount Excluded VAT"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Office Name"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Expense Date"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                {/* Fourth row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    label="Select Responsible Person"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    label="Select Team"
                    name="formId"
                    value={values.formId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.formId && touched.formId ? (
                    <Box sx={{ color: "red" }}>{errors.formId}</Box>
                  ) : null}
                </Grid>

                {/* {imageFields.map((field, index) => ( */}
                <Grid key={1} item xs={12} sm={4} md={4}>
                  <TextField
                    //   onChange={(e) =>
                    //     handleImageChange(index, e, imageFields, setImageFields)
                    //   }
                    label="Upload Receipt"
                    type="file"
                    accept=".png, .jpg, .jpeg"
                    fullWidth
                    size="small"
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                </Grid>
                {/* ))
                } */}

                {/* Submit Button */}
                <Grid item xs={12}>
                  <LoadButton
                    loading={loading}
                    type="submit"
                    variant="contained"
                    color="custom"
                  >
                    Submit
                  </LoadButton>
                </Grid>
              </Grid>
            </form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default AddExpenses;

const validationSchema = Yup.object().shape({
  projectName: Yup.string().required("Project Name is required"),
  srManager: Yup.string().required("Sr. Manager is required"),
  formId: Yup.string().required("Form ID is required"),
  members: Yup.array()
    .min(1, "At least one member is required")
    .required("Members are required"),
});
