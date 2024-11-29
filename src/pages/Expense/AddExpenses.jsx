import {
  Box,
  Button,
  Chip,
  CircularProgress,
  debounce,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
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
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../http/interceptor";
import Apis from "../../utils/apis";
import DropDown from "../../components/DropDown";
import { toast } from "react-toastify";
import { getProjects } from "../../store/reducers/project";
import { projectsList } from "../../store/services/project";
import * as Yup from "yup";
import BasicDialog from "../../components/BasicDialog";
import UploadCaseFile from "../../components/Booking/UploadCaseFile";
import { useGetExpenseDataQuery } from "../../store/services/expense";
import { DatePicker } from "@mui/x-date-pickers";
import SingleSelect from "../../components/SingleSelect";
import { useGetExpenseListDetailsByIdQuery } from "../../store/services/expenseListDetails";
import dayjs from "dayjs";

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
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [imageFields, setImageFields] = useState([{ images: [] }]);
  const { data: expenseID } = useGetExpenseListDetailsByIdQuery(id, {
    skip: !id,
  });

  console.log("id", expenseID);
  const [values, setValues] = useState({
    expenseCategory: "",
    expenseSubCategory: "",
    expenseAmount: "",
    vatPercent: "",
    officeName: "",
    expenseDate: dayjs(Date.now()),
    responsiblePerson: "",
    team: "",
    remarks: "",
  });
  const BORDER_COLOR = "#FFC857";

  console.log("rows test", rows);
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });

  const teamName = [
    { value: "673f38f45bca39bed94d7b59", label: "Suraj Kumar Gupta" },
    { value: "673f38f45bca39bed94d7b59", label: "Nadeem Ahmed" },
  ];

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
    // type: expenseType,
    // ...(checkQuery && query),
  };

  const {
    data: expense,
    isFetching: listFetching,
    refetch,
  } = useGetExpenseDataQuery(params);

  console.log("expense", expense);

  const ExpenseList = useMemo(() => {
    return (
      expense?.data?.map((dev) => ({
        value: dev?._id,
        label: dev?.CategoryName || "Unknown Category",
        subCategories: dev?.subCategory || [],
      })) || []
    );
  }, [expense]);

  const filteredSubCategories = useMemo(() => {
    const category = ExpenseList.find(
      (item) => item.value === selectedCategory
    );
    return category ? category.subCategories : [];
  }, [selectedCategory, ExpenseList]);

  console.log("filteredSubCategories", filteredSubCategories);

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
  console.log("setRows", rows);
  useEffect(() => {
    getUsers();
  }, [page, search]);

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue) => {
        setInputValue(newValue);
        setPage(1);
        // setRows([]);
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

  const handleImageChange = (e, fields, setFields) => {
    const newImageFields = [...fields];
    const selectedFiles = Array.from(e.target.files);
    newImageFields.forEach((item, index) => {
      item.images = selectedFiles; // Store the file objects
    });
  };

  const addImageField = (fields, setField, limit = 4) => {
    if (fields.length < limit) {
      setField([...fields, { images: [] }]);
    }
  };

  // console.log("expenseID", expenseID);
  useEffect(() => {
    if (id && expenseID) {
      // const expenseCategoryId = expenseID?.data?.expenseCategory || "";
      setValues({
        expenseCategory: expenseID?.data?.expenseCategory,
        expenseSubCategory: expenseID?.data?.expenseSubCategory,
        expenseAmount: expenseID?.data?.expenseAmount || null,
        vatPercent: expenseID?.data?.vatPercent || null,
        officeName: expenseID?.data?.officeName || "",
        expenseDate: dayjs(expenseID?.data?.expenseDate),
        responsiblePerson: expenseID?.data?.responsiblePerson || "",
        team: expenseID?.data?.team || "",
        remarks: expenseID?.data?.remarks || "",
        vatAmount: expenseID?.data?.vatAmount,
        amountExcludedVat: expenseID?.data?.amountExcludedVat,
      });
    }
  }, [id, expenseID]);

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
        {console.log("formDataID", id)}
        <Formik
          initialValues={values}
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            // let imageIndex = [];
            console.log("value", values);
            let sendData = {
              ...values,
              responsiblePerson: values?.responsiblePerson?._id,
            };
            const formData = new FormData();

            formData.append("data", JSON.stringify(sendData));
            imageFields.forEach((item, index) => {
              const files = item.images; // Array of file objects
              if (files && files.length > 0) {
                files.forEach((file) => {
                  formData.append("receipt", file); // Append each file to the "receipt" key
                });
              }
            });
            setLoading(true);
            try {
              if (id) {
                console.log("updateExpense", values);
                const { data } = await API_AXIOS.put(
                  `${Apis.updateExpense}/${id}`,
                  sendData
                );
                toast.success("Expense updated successfully");
              } else {
                const { data } = await API_AXIOS_MULTIPART.post(
                  Apis.addExpenseList,
                  formData
                );
              }
              // console.log("API Response", data);
              toast.success("Expense created successfully");
              navigate("/expense/expense-list");
            } catch (err) {
              console.error("Error sending data", err);
              toast.error(err?.response?.data || err);
            } finally {
              setLoading(false);
            }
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
              <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Expenses Information
                </Grid>

                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    label="Select Expense Category"
                    name="expenseCategory"
                    value={values.expenseCategory}
                    // onChange{(v) => setFieldValue()}
                    handleChange={(e) => {
                      const selectedCategoryId = e.target.value;

                      setSelectedCategory(selectedCategoryId);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    items={ExpenseList}
                  />
                  {errors.expenseCategory && touched.expenseCategory ? (
                    <Box sx={{ color: "red" }}>{errors.expenseCategory}</Box>
                  ) : null}
                </Grid>

                {/* Select Subcategory */}
                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    value={values.expenseSubCategory}
                    name="expenseSubCategory"
                    label="Select Expense Sub Category"
                    size="small"
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    items={filteredSubCategories.map((item) =>
                      // (item) => console.log("item", item)
                      ({
                        value: item?._id,
                        label: item?.subCategoryName,
                      })
                    )}
                  />
                  {errors.expenseSubCategory && touched.expenseSubCategory ? (
                    <Box sx={{ color: "red" }}>{errors.expenseSubCategory}</Box>
                  ) : null}
                </Grid>
                <Grid
                  item
                  sm={4}
                  sx={{ display: { xs: "none", sm: "block" } }}
                ></Grid>

                {/* Second row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Expense Amount"
                    name="expenseAmount"
                    value={values.expenseAmount}
                    onChange={(e) => {
                      handleChange(e);
                      const expenseAmount = parseFloat(e.target.value) || 0;
                      const vatPercent = parseFloat(values.vatPercent) || 0;
                      const amountVAT = (expenseAmount * vatPercent) / 100;
                      setFieldValue("vatAmount", amountVAT.toFixed(2));
                      const excludeVAT = expenseAmount - amountVAT;
                      setFieldValue("amountExcludedVat", excludeVAT.toFixed(2));
                    }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    type="number"
                  />
                  {errors.expenseAmount && touched.expenseAmount ? (
                    <Box sx={{ color: "red" }}>{errors.expenseAmount}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter VAT %"
                    name="vatPercent"
                    value={values.vatPercent}
                    onChange={(e) => {
                      handleChange(e);
                      const vatPercent = parseFloat(e.target.value) || 0;
                      const expenseAmount =
                        parseFloat(values.expenseAmount) || 0;
                      const amountVAT = (expenseAmount * vatPercent) / 100;
                      setFieldValue("vatAmount", amountVAT.toFixed(2));

                      // Calculate Amount Excluded VAT (Expense Amount - VAT Amount)
                      const excludeVAT = expenseAmount - amountVAT;
                      setFieldValue("amountExcludedVat", excludeVAT.toFixed(2));
                    }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    type="number"
                  />
                  {errors.vatPercent && touched.vatPercent ? (
                    <Box sx={{ color: "red" }}>{errors.vatPercent}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="VAT Amount"
                    name="vatAmount"
                    value={values.vatAmount}
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    variant="standard"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                </Grid>

                {/* Third row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Amount Excluded VAT"
                    name="amountExcludedVat"
                    value={values.amountExcludedVat}
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Office Name"
                    name="officeName"
                    value={values.officeName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.officeName && touched.officeName ? (
                    <Box sx={{ color: "red" }}>{errors.officeName}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <DatePicker
                    label={"Enter Expense Date"}
                    value={values.expenseDate}
                    name="expenseDate"
                    a
                    onChange={(newValue) =>
                      setFieldValue("expenseDate", newValue)
                    }
                    sx={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                  {errors.expenseDate && touched.expenseDate ? (
                    <Box sx={{ color: "red" }}>{errors.expenseDate}</Box>
                  ) : null}
                </Grid>

                {/* Fourth row with 3 fields */}
                {console.log("rows", rows)}
                <Grid item xs={12} sm={4}>
                  <DropDown
                    name="responsiblePerson"
                    value={values?.responsiblePerson}
                    // placeholder={"Select Name"}
                    options={rows || []}
                    // handleChange={handleChange}
                    onInputChange={handleInputChange}
                    onMenuScrollToBottom={() => handleMenuScrollToBottom()}
                    isLoading={loading}
                    onChange={(v) => setFieldValue("responsiblePerson", v)}
                    // getOptionValue={(option) => option._id}
                    getOptionLabel={(option) => option?.name}
                    width="100%"
                    isMulti={false}
                  />
                  {errors.responsiblePerson && touched.responsiblePerson ? (
                    <Box sx={{ color: "red" }}>{errors.responsiblePerson}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    label="Select Team"
                    name="team"
                    value={values.team}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    items={teamName}
                  />
                  {errors.team && touched.team ? (
                    <Box sx={{ color: "red" }}>{errors.team}</Box>
                  ) : null}
                </Grid>

                {/* <Box
                  sx={{
                    borderBottom: {
                      xs: `1px solid ${BORDER_COLOR}`,
                      md: `2px solid ${BORDER_COLOR}`,
                    },
                    width: "fit-content",
                  }}
                >
                  Payment Proof
                </Box>
                <Button
                  variant="contained"
                  size="small"
                  color="custom"
                  onClick={() => addImageField(imageFields, setImageFields, 9)}
                >
                  Add More
                </Button> */}

                {/* {imageFields.map((field, index) => ( */}
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    onChange={(e) => {
                      console.log("event", e);
                      handleImageChange(
                        // index,
                        e,
                        imageFields,
                        setImageFields
                      );
                    }}
                    type="file"
                    accept=".png, .jpg, .jpeg"
                    fullWidth
                    size="small"
                    inputProps={{ multiple: true }}
                  />
                </Grid>
                {/* ))/} */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Remark"
                    name="remarks"
                    value={values.remarks}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.remarks && touched.remarks ? (
                    <Box sx={{ color: "red" }}>{errors.remarks}</Box>
                  ) : null}
                </Grid>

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
  expenseCategory: Yup.string().required("Expense is required"),
  expenseSubCategory: Yup.string().required("Subcategory is required"),
  expenseAmount: Yup.number().required("Expense amount is required"),
  vatPercent: Yup.number()
    .required("VAT percentage is required")
    .max(100, "VAT percentage cannot exceed 100"),
  officeName: Yup.string().required("Office name is required"),
  expenseDate: Yup.date().required("Expense date is required"),
  responsiblePerson: Yup.object()
    // .shape({
    //   _id: Yup.string()
    //     .required("Responsible person ID is required"),
    //   name: Yup.string().required("Responsible person is required"),
    // })
    .required("Responsible person is required"),
  team: Yup.string().required("Team is required"),
  remarks: Yup.string().required("Remarks are required"),
});

// {
//   "expenseCategory": "Travel",
//   "expenseSubCategory": "Flight Tickets",
//   "expenseAmount": 1500,
//   "vatPercent": 5,
//   "officeName": "London Office",
//   "expenseDate": "2024-11-18",
//   "responsiblePerson": "653f38f45bca39bed94d7a59",
//   "team": "673f38f45bca39bed94d7b59",
//   "remarks": "Business trip to attend conference"
// }
