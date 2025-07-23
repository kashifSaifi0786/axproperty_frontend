import BasicSelect from "../../BasicSelect";
import { Formik } from "formik";
import React, { useCallback, useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { isAdmin, isAdminSrmanager } from "../../../utils/menuItems";
import CloseIcon from "@mui/icons-material/Close";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import LoadButton from "../../LoadButton";
import { useGetDepartmentDataQuery } from "../../../store/services/department";
import CustomRadio from "../../CustomRadio";
import MultiSelect from "../../MultiSelect";
import { Navigate } from "react-router-dom";
import { clearQuery, setQuery } from "../../../store/reducers/query";
import { useHierarchyUsersDataQuery } from "../../../store/services/user";
import { getTeams } from "../../../store/reducers/team";

const SalaryAdvancedFilter = ({
  handleApply,
  handleClose,
  title,
  advanceSearchParams,
  handleAdvanceSearchParams,
  isAdvanceSearchApplied,
  handleApplyAdvanceSearch,
  handleClearAdvanceSearch,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { query, type } = useSelector((state) => state.query);
  const { auth } = useSelector((state) => state.auth);
  const { teams } = useSelector((state) => state.teams);

  const getData = useCallback(() => {
    if (teams?.length === 0) {
      dispatch(getTeams());
    }
  }, [dispatch]);

  useEffect(() => {
    getData();
  }, [getData]);

  const handleClearFilters = () => {
    dispatch(clearQuery());
    handleClearAdvanceSearch();
    setValues(defaultValues);
    handleClose();
  };

  const defaultValues = {
    status: "",
    startDate: null,
    endDate: null,
    departmentId: undefined,
    srManager: [],
    manager: [],
    assistantManager: [],
    teamLead: [],
    agent: [],
    exclude: {
      srManager: false,
      manager: false,
      assistantManager: false,
      teamLead: false,
      agent: false,
    },
    teamId: undefined,
    dateKey: "createdAt",
  };

  const [values, setValues] = useState(() => {
    if (type === "salary") {
      return {
        ...defaultValues,
        status: query?.status ?? "",
        startDate: query?.startDate
          ? dayjs(query.startDate).startOf("day")
          : defaultValues.startDate,
        endDate: query?.endDate
          ? dayjs(query.endDate).endOf("day")
          : defaultValues.endDate,
        departmentId: query?.departmentId,
        srManager: query?.srManager ?? [],
        manager: query?.manager ?? [],
        assistantManager: query?.assistantManager ?? [],
        teamLead: query?.teamLead ?? [],
        agent: query?.agent ?? [],
        exclude: {
          srManager: query?.exclude?.srManager ?? false,
          manager: query?.exclude?.manager ?? false,
          assistantManager: query?.exclude?.assistantManager ?? false,
          teamLead: query?.exclude?.teamLead ?? false,
          agent: query?.exclude?.agent ?? false,
        },
        teamId: query?.teamId,
      };
    } else {
      return defaultValues;
    }
  });
  const { data: users = {} } = useHierarchyUsersDataQuery();

  const { data: departmentsData, isFetching: isFetchingDepartments } =
    useGetDepartmentDataQuery({
      page: 1,
      limit: Number.MAX_SAFE_INTEGER,
    });

  const departmentList = departmentsData?.data.map((itm) => ({
    label: itm?.name,
    value: itm._id,
  }));

  const statusList = [
    { label: "Paid", value: "Paid" },
    { label: "Unpaid", value: "Unpaid" },
    { label: "Pending", value: "Pending" },
  ];

  // Role access flags (define based on auth.role)
  const agent = auth?.role === "agent";
  const teamLeadAgent = auth?.role === "team_lead" || auth?.role === "agent";
  const AMTeamLeadAgent = teamLeadAgent || auth?.role === "assistant_manager";
  const ManagerAMTeamLeadAgent = AMTeamLeadAgent || auth?.role === "manager";
  const SrmManagerAMTeamLeadAgent =
    ManagerAMTeamLeadAgent || auth?.role === "sr_manager";

  return (
    <Formik
      initialValues={values}
      enableReinitialize
      onSubmit={async (values) => {
        setLoading(true);
        try {
          const finalValues = {
            ...values,
            startDate: values?.startDate
              ? dayjs(values?.startDate).toISOString()
              : "",
            endDate: values?.endDate
              ? dayjs(values?.endDate).toISOString()
              : "",
          };
          dispatch(setQuery({ values: finalValues, type: "salary" }));
          handleAdvanceSearchParams(values);
          handleApplyAdvanceSearch();
          //popup Close
          handleClose();
        } catch (err) {
          console.log("err", err);
        }
        setLoading(false);
      }}
    >
      {({ values, handleChange, setFieldValue, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
              <Typography
                sx={{
                  fontSize: { sm: "1rem", md: "1.5rem" },
                  color: "#000000",
                  fontWeight: 700,
                }}
              >
                {title}
              </Typography>
              <Divider
                sx={{
                  backgroundColor: "#FFC857",
                  width: "100%",
                  margin: "0 auto",
                }}
              />
            </Box>
            <CloseIcon onClick={handleClose} sx={{ cursor: "pointer" }} />
          </Box>
          <Grid container rowSpacing={3} columnSpacing={3} mt={0}>
            <Grid item xs={12} sm={6} md={4}>
              <Typography
                sx={{
                  fontSize: 18,
                  mb: 1,
                  fontWeight: 500,
                  color: "#000000",
                }}
              >
                Date Filter By
              </Typography>
              <BasicSelect
                value={values.dateKey}
                name={"dateKey"}
                size="small"
                handleChange={handleChange}
                items={[
                  { label: "Creation Time", value: "createdAt" },
                  { label: "Updation Time", value: "updatedAt" },
                ]}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography
                sx={{
                  fontSize: 18,
                  mb: 1,
                  fontWeight: 500,
                  color: "#000000",
                }}
              >
                Start Date
              </Typography>
              <DatePicker
                value={values.startDate}
                onChange={(newValue) => setFieldValue("startDate", newValue)}
                sx={{ width: "100%" }}
                placeholder="start date"
                format="DD/MM/YYYY"
                slotProps={{
                  field: {
                    size: "small",
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography
                sx={{
                  fontSize: 18,
                  mb: 1,
                  fontWeight: 500,
                  color: "#000000",
                }}
              >
                End Date
              </Typography>
              <DatePicker
                value={values.endDate}
                onChange={(newValue) => setFieldValue("endDate", newValue)}
                sx={{ width: "100%" }}
                placeholder="End Date"
                format="DD/MM/YYYY"
                slotProps={{
                  field: {
                    size: "small",
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Typography
                sx={{
                  fontSize: 18,
                  mb: 1,
                  fontWeight: 500,
                  color: "#000000",
                }}
              >
                Status
              </Typography>
              <BasicSelect
                value={values.status}
                name={"status"}
                size="small"
                handleChange={handleChange}
                items={statusList}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Typography
                sx={{
                  fontSize: 18,
                  mb: 1,
                  fontWeight: 500,
                  color: "#000000",
                }}
              >
                Department
              </Typography>
              <BasicSelect
                value={
                  values?.departmentId?.length > 0 ? values?.departmentId : ""
                }
                name={"departmentId"}
                size="small"
                handleChange={handleChange}
                items={departmentList}
              />
            </Grid>

            {/* {console.log("207", values.individual)} */}

            <>
              {isAdminSrmanager.includes(auth?.role) && (
                <Grid item xs={12} sm={6} md={4}>
                  <Stack
                    direction="row"
                    spacing={5}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Sr Manager
                    </Typography>
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="12px"
                          onChange={(e) =>
                            setFieldValue("exclude", {
                              ...(values.exclude || {}),
                              srManager: e.target.checked,
                            })
                          }
                          checked={values.exclude.srManager}
                        />
                      }
                      label="Exclude"
                    />
                  </Stack>

                  <MultiSelect
                    value={values.srManager}
                    name={"srManager"}
                    // size="small"
                    handleChange={setFieldValue}
                    items={users?.["sr_manager"]}
                  />
                </Grid>
              )}

              {!ManagerAMTeamLeadAgent && (
                <Grid item xs={12} sm={6} md={4}>
                  <Stack
                    direction="row"
                    spacing={5}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Team Manager
                    </Typography>
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="12px"
                          onChange={(e) =>
                            setFieldValue("exclude", {
                              ...(values.exclude || {}),
                              manager: e.target.checked,
                            })
                          }
                          checked={values.exclude.manager}
                        />
                      }
                      label="Exclude"
                    />
                  </Stack>
                  <MultiSelect
                    value={values.manager}
                    name={"manager"}
                    // size="small"
                    handleChange={setFieldValue}
                    items={users?.["manager"]}
                  />
                </Grid>
              )}

              {!AMTeamLeadAgent && (
                <Grid item xs={12} sm={6} md={4}>
                  <Stack
                    direction="row"
                    spacing={5}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Assistant Manager
                    </Typography>
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="12px"
                          onChange={(e) =>
                            setFieldValue("exclude", {
                              ...(values.exclude || {}),
                              assistantManager: e.target.checked,
                            })
                          }
                          checked={values.exclude.assistantManager}
                        />
                      }
                      label="Exclude"
                    />
                  </Stack>
                  <MultiSelect
                    value={values.assistantManager}
                    name={"assistantManager"}
                    // size="small"
                    handleChange={setFieldValue}
                    items={users?.["assistant_manager"]}
                  />
                </Grid>
              )}

              {!teamLeadAgent && (
                <Grid item xs={12} sm={6} md={4}>
                  <Stack
                    direction="row"
                    spacing={5}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Team Lead
                    </Typography>
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="12px"
                          onChange={(e) =>
                            setFieldValue("exclude", {
                              ...(values.exclude || {}),
                              teamLead: e.target.checked,
                            })
                          }
                          checked={values.exclude.teamLead}
                        />
                      }
                      label="Exclude"
                    />
                  </Stack>
                  <MultiSelect
                    value={values.teamLead}
                    name={"teamLead"}
                    // size="small"
                    handleChange={setFieldValue}
                    items={users?.["team_lead"]}
                  />
                </Grid>
              )}
              {!agent && (
                <Grid item xs={12} sm={6} md={4}>
                  <Stack
                    direction="row"
                    spacing={5}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Agents
                    </Typography>
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="12px"
                          onChange={(e) =>
                            setFieldValue("exclude", {
                              ...(values.exclude || {}),
                              agent: e.target.checked,
                            })
                          }
                          checked={values.exclude.agent}
                        />
                      }
                      label="Exclude"
                    />
                  </Stack>
                  <MultiSelect
                    value={values.agent}
                    name={"agent"}
                    // size="small"
                    handleChange={setFieldValue}
                    items={users?.["agent"]}
                  />
                </Grid>
              )}

              {!agent && (
                <Grid item xs={12} sm={6} md={4}>
                  <Stack
                    direction="row"
                    spacing={5}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Team
                    </Typography>
                  </Stack>
                  <BasicSelect
                    value={values?.teamId?.length > 0 ? values.teamId : ""}
                    name={"teamId"}
                    size="small"
                    handleChange={handleChange}
                    items={teams.map((itm) => ({
                      value: itm._id,
                      label: itm.name,
                    }))}
                  />
                </Grid>
              )}
            </>

            <Grid
              item
              xs={12}
              display="flex"
              alignItems="center"
              gap={2}
              mb={2}
            >
              <LoadButton
                loading={loading}
                type="submit"
                variant="contained"
                color="custom"
                sx={{ width: 120 }}
              >
                Apply
              </LoadButton>

              {isAdvanceSearchApplied && (
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </Button>
              )}
            </Grid>
          </Grid>
        </form>
      )}
    </Formik>
  );
};

export default SalaryAdvancedFilter;
