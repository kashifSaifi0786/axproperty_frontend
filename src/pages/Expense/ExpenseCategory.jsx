// import React, { useEffect, useState } from "react";
// import CustomInputWithButtons from "../../components/CustomInputWithButtons";
// import { Box, Grid, TextField, Typography } from "@mui/material";
// import { Formik } from "formik";
// import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
// import LoadButton from "../../components/LoadButton";
// import { API_AXIOS } from "../../http/interceptor";
// import Apis from "../../utils/apis";
// import { toast } from "react-toastify";
// import { useDispatch } from "react-redux";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { getExpenseCat } from "../../store/reducers/expenseCat";
// import {
//   expenseCatList,
//   useGetExpenseCatDataQuery,
// } from "../../store/services/expenseCat";
// import { useGetExpenseCatDetailsByIdQuery } from "../../store/services/expenseCatDetails";

// const ExpenseCategory = () => {
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const id = queryParams.get("id");
//   console.log("id", id);
//   const [loading, setLoading] = useState(false);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { data: expenseCatData, refetch } =
//     useGetExpenseCatDetailsByIdQuery(id);
//   console.log("api data id", expenseCatData);
//   const [values, setValues] = useState({
//     categoryName: "",
//     subCategories: [],
//   });

//   useEffect(() => {
//     if (id) {
//       refetch();
//     }
//   }, [id, refetch]);

//   useEffect(() => {
//     if (id && expenseCatData) {
//       setValues({
//         categoryName: expenseCatData?.data?.CategoryName || "",
//         subCategories: expenseCatData?.data?.subCategory.map(
//           (item) => item.CategoryName
//         ),
//       });
//     }
//   }, [id, expenseCatData]);
//   return (
//     <>
//       <Typography
//         sx={{ fontSize: "30px", fontWeight: "800", lineHeight: "39.84px" }}
//       >
//         Expenses
//       </Typography>
//       <Breadcrumbs />
//       <Box
//         sx={{
//           p: "2.8rem",
//           marginTop: "1rem",
//           border: "1px solid",
//           borderColor: "custom.main",
//           borderRadius: 2,
//           bgcolor: "#FCFAFA",
//           "@media(max-width: 600px)": {
//             p: "18px",
//           },
//         }}
//       >
//         <Typography
//           sx={{
//             fontSize: "30px",
//             fontWeight: "700",
//             lineHeight: "32.84px",
//             mb: "10px",
//           }}
//         >
//           Expense Category & Sub Category
//         </Typography>
//         <Box
//           sx={{
//             maxWidth: "470px",
//             borderBottom: "1px solid #FFC857",
//             marginBottom: "2rem",
//           }}
//         />
//         <Formik
//           initialValues={{
//             categoryName: "",
//             subCategories: [],
//           }}
//           enableReinitialize
//           onSubmit={async (values) => {
//             // Log all form values upon submission
//             const formattedSubCategories = values.subCategories.map(
//               (subCategory) => ({
//                 subCategoryName: subCategory,
//               })
//             );
//             let sendData = {
//               categoryName: values.categoryName,
//               subCategories: formattedSubCategories,
//             };
//             setLoading(true);
//             try {
//               const { data } = await API_AXIOS.post(
//                 Apis.addExpenseCat,
//                 sendData
//               );
//               toast.success("Category added successfully");
//               dispatch(getExpenseCat());
//               dispatch(expenseCatList.util.invalidateTags(["ExpenseCat"]));
//               // refetch();
//               navigate("/expense");
//             } catch (err) {
//               toast.error(err?.response?.data || err);
//             }
//             setLoading(false);
//           }}
//         >
//           {({
//             values,
//             errors,
//             touched,
//             handleChange,
//             handleBlur,
//             setFieldValue,
//             handleSubmit,
//           }) => (
//             <form onSubmit={handleSubmit}>
//               <Grid container rowSpacing={6} columnSpacing={4}>
//                 <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
//                   Add Expense Category
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <TextField
//                     label="Enter Expenses"
//                     name="categoryName"
//                     value={values.categoryName}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     fullWidth
//                     size="small"
//                   />
//                   {errors.expense && touched.expense ? (
//                     <Box sx={{ color: "red" }}>{errors.expense}</Box>
//                   ) : null}
//                 </Grid>
//                 <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
//                   Add Sub Category
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <CustomInputWithButtons
//                     title="Enter Category"
//                     placeholder="Type category"
//                     value={values.subCategories} // Pass subCategories here
//                     name="subCategories" // Name should match the field in Formik
//                     onChange={(e) =>
//                       setFieldValue("subCategories", e.target.value)
//                     } // Pass setFieldValue here
//                   />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <LoadButton
//                     loading={loading}
//                     type="submit"
//                     variant="contained"
//                     color="custom"
//                   >
//                     Submit
//                   </LoadButton>
//                 </Grid>
//               </Grid>
//             </form>
//           )}
//         </Formik>
//       </Box>
//     </>
//   );
// };

// export default ExpenseCategory;

import React, { useEffect, useState } from "react";
import CustomInputWithButtons from "../../components/CustomInputWithButtons";
import { Box, Grid, TextField, Typography } from "@mui/material";
import { Formik } from "formik";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import LoadButton from "../../components/LoadButton";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getExpenseCat } from "../../store/reducers/expenseCat";
import {
  expenseCatList,
  useGetExpenseCatDataQuery,
} from "../../store/services/expenseCat";
import { useGetExpenseCatDetailsByIdQuery } from "../../store/services/expenseCatDetails";

const ExpenseCategory = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get("id");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: expenseCatData, refetch } =
    useGetExpenseCatDetailsByIdQuery(id);

  const [values, setValues] = useState({
    categoryName: "",
    subCategories: [],
  });

  useEffect(() => {
    if (id) {
      refetch();
    }
  }, [id, refetch]);

  useEffect(() => {
    if (id && expenseCatData) {
      setValues({
        categoryName: expenseCatData?.data?.CategoryName || "",
        subCategories:
          expenseCatData?.data?.subCategory.map(
            (item) => item.subCategoryName
          ) || [],
      });
    }
  }, [id, expenseCatData]);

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
        <Typography
          sx={{
            fontSize: "30px",
            fontWeight: "700",
            lineHeight: "32.84px",
            mb: "10px",
          }}
        >
          Expense Category & Sub Category
        </Typography>
        <Box
          sx={{
            maxWidth: "470px",
            borderBottom: "1px solid #FFC857",
            marginBottom: "2rem",
          }}
        />
        <Formik
          initialValues={values}
          enableReinitialize
          onSubmit={async (values) => {
            const formattedSubCategories = values.subCategories.map(
              (subCategory) => ({
                subCategoryName: subCategory,
              })
            );
            let sendData = {
              categoryName: values.categoryName,
              subCategories: formattedSubCategories,
            };
            setLoading(true);
            try {
              const { data } = await API_AXIOS.post(
                Apis.addExpenseCat,
                sendData
              );
              toast.success("Category added successfully");
              dispatch(getExpenseCat());
              dispatch(expenseCatList.util.invalidateTags(["ExpenseCat"]));
              navigate("/expense");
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
              <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Add Expense Category
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Enter Expenses"
                    name="categoryName"
                    value={values.categoryName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.expense && touched.expense ? (
                    <Box sx={{ color: "red" }}>{errors.expense}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Add Sub Category
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomInputWithButtons
                    title="Enter Sub Category"
                    placeholder="Type Sub category"
                    value={values.subCategories} // Ensure it holds an array of category names
                    name="subCategories" // This should match Formik's field name
                    onChange={(e) => {
                      if (id) {
                        const newCategories = e.target.value
                          .split(",")
                          .map((cat) => cat.trim());
                        setFieldValue("subCategories", newCategories);
                      } else {
                        setFieldValue("subCategories", e.target.value);
                      } // Update with array of subcategories
                    }}
                    // id={id}
                  />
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
              </Grid>
            </form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default ExpenseCategory;
