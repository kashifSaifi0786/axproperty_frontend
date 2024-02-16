import {
  Box,
  Button,
  Chip,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../components/User/Header";
import BasicSelect from "../../components/BasicSelect";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { getTeams } from "../../store/reducers/team";
import { TeamSchema } from "../../utils/validation";
import LoadButton from "../../components/LoadButton";

const AddTeam = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { teams } = useSelector((state) => state.teams);
  const { users } = useSelector((state) => state.users);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    name: "",
    srManagerId: "",
    managerId: "",
    assistantManagerId: "",
    teamLeadId: "",
    agents: [],
  });

  useEffect(() => {
    const filtered = teams.find((team) => team._id === id);
    if (filtered) {
      setValues({
        ...filtered,
        srManagerId: filtered?.srManager?._id || "",
        managerId: filtered?.manager?._id || "",
        assistantManagerId: filtered?.assistantManager?._id || "",
        teamLeadId: filtered?.teamLead?._id || "",
        agents: filtered?.agents?.map((agent) => agent._id),
      });
    }
    console.log(filtered);
  }, [searchParams, teams, id]);

  const filterUsers = (value) => {
    return users
      ?.filter((user) =>
        user.role === value ? { _id: user._id, value: user.name } : null
      )
      .map((user) => ({ value: user._id, label: user.name }));
  };

  return (
    <>
      <Header />
      <Box
        sx={{
          p: "2.8rem",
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
          enableReinitialize={true}
          validationSchema={TeamSchema}
          onSubmit={async (values) => {
            setLoading(true);
            try {
              if (id) {
                const { data } = await API_AXIOS.put(
                  `${Apis.teamUpdatedById}${id}`,
                  values
                );
                toast.success("Team Updated successfully");
              } else {
                const { data } = await API_AXIOS.post(Apis.team, {
                  ...values,
                  createdBy: auth._id,
                });
                toast.success("Team created successfully");
              }

              dispatch(getTeams());
              navigate("/users/teams");
            } catch (err) {
              toast.error(err.response.data);
            }
            setLoading(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            setFieldValue,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Team Information
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.name && touched.name ? (
                    <Box sx={{ color: "red" }}>{errors.name}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    label={"Sr Manager"}
                    name={"srManagerId"}
                    items={filterUsers("sr_manager")}
                    value={values.srManagerId}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    size="small"
                  />
                  {errors.srManagerId && touched.srManagerId ? (
                    <Box sx={{ color: "red" }}>{errors.srManagerId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    label={"Assistant Manager"}
                    name={"assistantManagerId"}
                    items={filterUsers("assistant_manager")}
                    value={values.assistantManagerId}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    size="small"
                  />
                  {errors.assistantManagerId && touched.assistantManagerId ? (
                    <Box sx={{ color: "red" }}>{errors.assistantManagerId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    label={"Manager"}
                    name={"managerId"}
                    items={filterUsers("manager")}
                    value={values.managerId}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    size="small"
                  />
                  {errors.managerId && touched.managerId ? (
                    <Box sx={{ color: "red" }}>{errors.managerId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    label={"Team Lead"}
                    name={"teamLeadId"}
                    items={filterUsers("team_lead")}
                    value={values.teamLeadId}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    size="small"
                  />
                  {errors.teamLeadId && touched.teamLeadId ? (
                    <Box sx={{ color: "red" }}>{errors.teamLeadId}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="demo-multiple-chip-label">
                      Agents
                    </InputLabel>
                    <Select
                      multiple
                      value={values.agents}
                      onChange={(event) => {
                        const {
                          target: { value },
                        } = event;
                        setFieldValue(
                          "agents",
                          typeof value === "string" ? value.split(",") : value
                        );
                      }}
                      input={
                        <OutlinedInput id="select-multiple-chip" label="Chip" />
                      }
                      renderValue={(selected) => (
                        <Box
                          sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}
                        >
                          {selected.map((value) => (
                            <Chip
                              key={value}
                              label={
                                users?.filter((user) => user._id === value)[0]
                                  ?.name
                              }
                            />
                          ))}
                        </Box>
                      )}
                    >
                      {filterUsers("agent")?.map((item) => (
                        <MenuItem key={item.value} value={item.value}>
                          {item.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <LoadButton
                    loading={loading}
                    type="submit"
                    variant="contained"
                    color="custom"
                  >
                    {id ? "Update Team" : "Create Team"}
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

export default AddTeam;
