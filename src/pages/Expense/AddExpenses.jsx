import { Box, debounce, Grid, TextField, Typography } from "@mui/material";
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
import * as Yup from "yup";
import { useGetExpenseDataQuery } from "../../store/services/expense";
import { DatePicker } from "@mui/x-date-pickers";
import { useGetExpenseListDetailsByIdQuery } from "../../store/services/expenseListDetails";
import dayjs from "dayjs";
import { useGetExpenseTeamDataQuery } from "../../store/services/teamRoleExpense";

const AddExpenses = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setsubmitLoading] = useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [imageFields, setImageFields] = useState([{ images: [] }]);
  const { data: expenseID } = useGetExpenseListDetailsByIdQuery(id, {
    skip: !id,
  });

  ////////////////////Expense Team Role///////////////////
  const teamParams = {
    role: ["sup_admin", "sr_manager"],
    page: 1,
    limit: 10,
    pagination: true,
  };
  const { data } = useGetExpenseTeamDataQuery(teamParams);
  const transformedTeamNames = data?.data.map((item) => ({
    value: item._id,
    label: item.name,
  }));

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

  console.log("rows test", rows);
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });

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

  const handleImageChange = (e, fields, setFields) => {
    const newImageFields = [...fields];
    const selectedFiles = Array.from(e.target.files);
    newImageFields.forEach((item, index) => {
      item.images = selectedFiles;
    });
  };

  const addImageField = (fields, setField, limit = 4) => {
    if (fields.length < limit) {
      setField([...fields, { images: [] }]);
    }
  };

  useEffect(() => {
    if (id && expenseID?.data) {
      setValues({
        // expenseCategory: expenseID?.data?.expenseCategory?._id,
        // expenseSubCategory: expenseID?.data?.expenseSubCategory?._id,
        expenseAmount: expenseID?.data?.expenseAmount || null,
        vatPercent: expenseID?.data?.vatPercent || null,
        officeName: expenseID?.data?.officeName || "",
        expenseDate: dayjs(expenseID?.data?.expenseDate),
        responsiblePerson: expenseID?.data?.responsiblePerson || "",
        team: expenseID?.data?.team || "",
        remarks: expenseID?.data?.remarks || "",
        vatAmount: expenseID?.data?.vatAmount
          ? expenseID?.data?.vatAmount.toFixed(2)
          : null,
        amountExcludedVat: expenseID?.data?.amountExcludedVat
          ? expenseID?.data?.amountExcludedVat.toFixed(2)
          : null,
      });
    }
  }, [id, expenseID]);

  useEffect(() => {
    if (id && expenseID?.data) {
      const expenseCategoryName = expenseID?.data?.expenseCategory?.name;
      const expenseSubCategoryName = expenseID?.data?.expenseSubCategory?.name;
      console.log("expenseSubCategoryName", expenseSubCategoryName);
      const category = ExpenseList.find(
        (item) => item.label === expenseCategoryName
      );

      if (category) {
        setSelectedCategory(category.value);
        setValues((prevValues) => {
          const matchedSubCategory = category.subCategories.find(
            (sub) => sub.subCategoryName === expenseSubCategoryName
          );

          return {
            ...prevValues,
            expenseCategory: category.value,
            expenseSubCategory: matchedSubCategory
              ? matchedSubCategory._id
              : "",
          };
        });
      }
    }
  }, [id, expenseID?.data, ExpenseList]);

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
            console.log("valueupdate", values);
            let sendData = {
              ...values,
              responsiblePerson: values?.responsiblePerson?._id,
            };
            const formData = new FormData();

            formData.append("data", JSON.stringify(sendData));
            imageFields.forEach((item, index) => {
              const files = item.images;
              if (files && files.length > 0) {
                files.forEach((file) => {
                  formData.append("receipt", file);
                });
              }
            });
            setsubmitLoading(true);
            // try {
            //   if (id) {
            //     console.log("updateExpense", values);
            //     const { data } = await API_AXIOS.put(
            //       `${Apis.updateExpense}/${id}`,
            //       sendData
            //     );
            //     toast.success("Expense updated successfully");
            //   } else {
            //     const { data } = await API_AXIOS_MULTIPART.post(
            //       Apis.addExpenseList,
            //       formData
            //     );
            //   }
            //   // console.log("API Response", data);
            //   toast.success("Expense created successfully");
            //   navigate("/expense/expense-list");
            // } catch (err) {
            //   console.error("Error sending data", err);
            //   toast.error(err?.response?.data || err);
            // } finally {
            //   setLoading(false);
            // }
            try {
              if (id) {
                const { data } = await API_AXIOS_MULTIPART.put(
                  `${Apis.updateExpense}/${id}`,
                  formData
                );
                toast.success("Expense updated successfully");
              } else {
                const { data } = await API_AXIOS_MULTIPART.post(
                  Apis.addExpenseList,
                  formData
                );
                toast.success("Expense created successfully");
              }
              navigate("/expense/expense-list");
            } catch (err) {
              console.error("Error sending data", err);
              toast.error(err?.response?.data || err);
            } finally {
              setsubmitLoading(false);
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
                    handleChange={(e) => {
                      const selectedCategoryId = e.target.value;
                      setSelectedCategory(selectedCategoryId);
                      setValues((prevValues) => ({
                        ...prevValues,
                        expenseCategory: selectedCategoryId,
                        expenseSubCategory: "",
                      }));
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

                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    value={values.expenseSubCategory}
                    name="expenseSubCategory"
                    label="Select Expense Sub Category"
                    size="small"
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    items={filteredSubCategories.map((item) => ({
                      value: item?._id,
                      label: item?.subCategoryName,
                    }))}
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

                {console.log("rows", rows)}
                <Grid item xs={12} sm={4}>
                  <DropDown
                    name="responsiblePerson"
                    value={values?.responsiblePerson}
                    options={rows || []}
                    onInputChange={handleInputChange}
                    onMenuScrollToBottom={() => handleMenuScrollToBottom()}
                    isLoading={loading}
                    onChange={(v) => setFieldValue("responsiblePerson", v)}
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
                    items={transformedTeamNames}
                  />
                  {errors.team && touched.team ? (
                    <Box sx={{ color: "red" }}>{errors.team}</Box>
                  ) : null}
                </Grid>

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
                    loading={submitLoading}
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
  responsiblePerson: Yup.object().required("Responsible person is required"),
  team: Yup.string().required("Team is required"),
  remarks: Yup.string().required("Remarks are required"),
});
