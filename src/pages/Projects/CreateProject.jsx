import {
  Box,
  Checkbox,
  debounce,
  FormControlLabel,
  Grid,
  IconButton,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import { useLocation, useNavigate } from "react-router-dom";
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
import InfoIcon from "@mui/icons-material/Info";
import * as Yup from "yup";
import { useGetProjectDetailsByIdQuery } from "../../store/services/projectDetails";
import { source } from "../../utils/menuItems";

const CreateProject = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get("id");
  console.log("id", id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const [loading, setLoading] = useState(false);
  const [submitLoading, setsubmitLoading] = useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { data: project, refetch } = useGetProjectDetailsByIdQuery(id, {
    skip: !id,
  });
  const [values, setValues] = useState({
    projectName: "",
    srManager: "",
    formId: "",
    source: "",
    pageName: "",
    members: [],
    isRoadShow: false,
  });

  useEffect(() => {
    if (id) {
      refetch();
    }
  }, [id, refetch]);

  const filterUsers = (value) => {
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

  useEffect(() => {
    if (id && project) {
      const selectedSource =
        source.find((item) => item.label === project?.data?.pageName) ||
        source[0]; // Default to the first source if no match

      setValues({
        projectName: project?.data?.projectName || "",
        srManager: project?.data?.srManager?._id,
        formId: project?.data?.formId || "",
        members: project?.data?.members || [],
        isRoadShow: project?.data?.isRoadShow || false,
        pageName: project?.data?.pageName || "",
        source: selectedSource?.value || "",
      });
    }
  }, [id, project]);

  return (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: "800", lineHeight: "39.84px" }}
      >
        Project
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
            setsubmitLoading(true);
            try {
              if (id && project) {
                console.log("values", values);
                const { data } = await API_AXIOS.post(
                  `${Apis.updateProject}/${id}`,
                  sendData
                );
                toast.success("Project updated successfully");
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
            setsubmitLoading(false);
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
                  Project Information
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Project Name"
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
                    label={"Select Sr. Manager"}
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
                    label="Form ID"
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
                    label="Page Name"
                    name="pageName"
                    value={values.pageName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.pageName && touched.pageName ? (
                    <Box sx={{ color: "red" }}>{errors.pageName}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    name="source"
                    label={"Select Select"}
                    size="small"
                    value={values.source}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    items={source}
                  />
                  {errors.source && touched.source ? (
                    <Box sx={{ color: "red" }}>{errors.source}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={values.isRoadShow}
                        onChange={handleChange}
                        name="isRoadShow"
                      />
                    }
                    label={
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <span>Road Show Project</span>
                        <Tooltip
                          title={
                            "If enabled, international leads will not be assigned to senior manager."
                          }
                          arrow
                        >
                          <IconButton
                            sx={{
                              marginLeft: 1,
                              color: "grey.500",
                              width: "30px",
                              height: "30px",
                            }}
                            size="small"
                          >
                            <InfoIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    }
                  />
                </Grid>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Add Members
                </Grid>
                <Grid item xs={12} sm={6}>
                  <DropDown
                    name="members"
                    value={values?.members}
                    placeholder="Search"
                    isMulti={true}
                    options={rows || []}
                    onInputChange={handleInputChange}
                    onMenuScrollToBottom={() => handleMenuScrollToBottom()}
                    isLoading={loading}
                    onChange={(v) => setFieldValue("members", v)}
                    getOptionLabel={(option) => option?.name}
                  />
                  {errors.members && touched.members ? (
                    <Box sx={{ color: "red" }}>{errors.members}</Box>
                  ) : null}
                </Grid>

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

export default CreateProject;

const validationSchema = Yup.object().shape({
  projectName: Yup.string().required("Project Name is required"),
  srManager: Yup.string().required("Sr. Manager is required"),
  formId: Yup.string().required("Form ID is required"),
  pageName: Yup.string().label("Page Name"),
  source: Yup.string().required("Source is required"),
  members: Yup.array()
    .min(1, "At least one member is required")
    .required("Members are required"),
});
