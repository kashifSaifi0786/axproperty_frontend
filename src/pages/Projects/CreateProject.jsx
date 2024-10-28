import {
  Box,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AddBulk from "../../components/Lead/AddBulk";
import { Formik } from "formik";
import { LeadSchema, LeadSchemaAdmin } from "../../utils/validation";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { leadsApi } from "../../store/services/leads";
import { leadType } from "../../utils/menuItems";
import LoadButton from "../../components/LoadButton";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { DatePicker } from "@mui/x-date-pickers";

const CreateProject = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const { teams } = useSelector((state) => state.teams);
  const { leads } = useSelector((state) => state.leads);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    name: "",
    mobile: "",
    code: "971",
    clientName: "",
    clientEmail: "",
    type: "",
    whatsapp: "",
    srManager: "",
    assign: "",
  });

  useEffect(() => {
    let srManager = "";
    const lead = leads.find((lead) => lead._id === id);
    if (lead) {
      const whtsppSplit = lead.whatsapp?.split("/");
      const whatsappNumber = whtsppSplit[whtsppSplit.length - 1];

      const [code, mobile] = lead.clientMobile.split("-");

      if (lead.self) {
        teams?.forEach((team) => {
          if (team.srManager?._id === lead.assign?._id) {
            srManager = team.srManager?._id;
            return;
          } else if (team.manager?._id === lead.assign?._id) {
            srManager = team.srManager?._id;
            return;
          } else if (team.assigntantManager?._id === lead.assign?._id) {
            srManager = team.srManager?._id;
            return;
          } else if (team.teamLead?._id === lead.assign?._id) {
            srManager = team.srManager?._id;
            return;
          } else if (team.agents && team.agents.length > 0) {
            team.agents.forEach((ag) => {
              if (ag._id === lead.assign?._id) {
                srManager = team.srManager?._id;
                return;
              }
            });
          }
        });
      }

      setValues({
        name: lead.name,
        clientName: lead.clientName,
        clientEmail: lead.clientEmail,
        code,
        mobile,
        type: lead.type,
        srManager: lead.team ? lead.team?.srManager : srManager,
        whatsapp: whatsappNumber,
        assign: lead.assign?._id,
      });
    }
  }, [id, leads]);

  const filterUsers = (value) => {
    return users
      ?.filter((user) =>
        user?.role === value ? { _id: user?._id, value: user?.name } : null
      )
      .map((user) => ({ value: user?._id, label: user?.name }));
  };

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
          validationSchema={
            auth?.role === "sup_admin" || auth?.role === "sub_admin"
              ? LeadSchemaAdmin
              : LeadSchema
          }
          onSubmit={async (values) => {
            setLoading(true);
            const { srManager, code, mobile, whatsapp, assign, ...rest } =
              values;
            try {
              if (id) {
                const { data } = await API_AXIOS.put(
                  `${Apis.leadUpdateById}${id}`,
                  {
                    data: {
                      ...rest,
                      clientMobile: `${code}-${mobile}`,
                      whatsapp: `https://wa.me/${whatsapp}`,
                    },
                    srManager,
                    assign: assign ? assign : srManager,
                  }
                );

                toast.success("Lead Updated successfully");
              } else {
                const { data } = await API_AXIOS.post(Apis.leads, {
                  data: {
                    ...rest,
                    clientMobile: `${code}-${mobile}`,
                    whatsapp: `https://wa.me/${whatsapp}`,
                  },
                  srManager,
                  assign: srManager,
                });

                toast.success("Lead saved successfully");
              }
              // dispatch(getLeads());
              dispatch(leadsApi.util.invalidateTags(["Leads"]));
              navigate("/leads");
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

                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    name="type"
                    label={"Select Sr. Manager"}
                    size="small"
                    value={values.type}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    items={leadType}
                  />
                  {errors.type && touched.type ? (
                    <Box sx={{ color: "red" }}>{errors.type}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Form ID"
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
                {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
                  <>
                    <Grid
                      item
                      xs={12}
                      sx={{ fontSize: "1.5rem", fontWeight: 700 }}
                    >
                      Add Members
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <BasicSelect
                        name="srManager"
                        label={"Select Members"}
                        size="small"
                        value={values.srManager}
                        handleChange={handleChange}
                        handleBlur={handleBlur}
                        items={filterUsers("sr_manager")}
                      />
                      {errors.srManager && touched.srManager ? (
                        <Box sx={{ color: "red" }}>{errors.srManager}</Box>
                      ) : null}
                    </Grid>
                  </>
                )}

                <Grid item xs={6} md={6}></Grid>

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

export default CreateProject;
