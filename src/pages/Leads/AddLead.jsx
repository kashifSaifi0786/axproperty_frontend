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
import LoadButton from "../../components/LoadButton";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { API_AXIOS } from "../../http/interceptor";
import { LeadSchema, LeadSchemaAdmin } from "../../utils/validation";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import AddBulk from "../../components/Lead/AddBulk";
import { countryCodes, leadType } from "../../utils/menuItems";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import CustomAutoCom from "../../components/CustomAutoCom";
import { leadsApi } from "../../store/services/leads";
import { useGetLeadDetailsByIdQuery } from "../../store/services/leadDetail";

const AddLead = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const { teams } = useSelector((state) => state.teams);
  const { leads } = useSelector((state) => state.leads);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const { data: editLead = {} } = useGetLeadDetailsByIdQuery(id);
  const [values, setValues] = useState({
    source: "",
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
  // const leadUpdate = leads.find((lead) => lead._id === id);
  console.log("values", editLead?.clientMobile);

  // useEffect(() => {
  //   let srManager = "";
  //   const lead = leads.find((lead) => lead._id === id);
  //   if (lead) {
  //     const whtsppSplit = lead.whatsapp?.split("/");
  //     const whatsappNumber = whtsppSplit[whtsppSplit.length - 1];

  //     const [code, mobile] = lead.clientMobile.split("-");

  //     if (lead.self) {
  //       teams?.forEach((team) => {
  //         if (team.srManager?._id === lead.assign?._id) {
  //           srManager = team.srManager?._id;
  //           return;
  //         } else if (team.manager?._id === lead.assign?._id) {
  //           srManager = team.srManager?._id;
  //           return;
  //         } else if (team.assigntantManager?._id === lead.assign?._id) {
  //           srManager = team.srManager?._id;
  //           return;
  //         } else if (team.teamLead?._id === lead.assign?._id) {
  //           srManager = team.srManager?._id;
  //           return;
  //         } else if (team.agents && team.agents.length > 0) {
  //           team.agents.forEach((ag) => {
  //             if (ag._id === lead.assign?._id) {
  //               srManager = team.srManager?._id;
  //               return;
  //             }
  //           });
  //         }
  //       });
  //     }

  //     setValues({
  //       source: editLead.source,
  //       name: lead.name,
  //       clientName: lead.clientName,
  //       clientEmail: lead.clientEmail,
  //       code,
  //       mobile,
  //       type: lead.type,
  //       srManager: lead.team ? lead.team?.srManager : srManager,
  //       whatsapp: whatsappNumber,
  //       assign: lead.assign?._id,
  //     });
  //   }
  // }, [id, leads]);

  useEffect(() => {
    if (editLead) {
      const editCode = editLead?.clientMobile?.split("-")[0]; // Default to "971" if no code
      const editMobile = editLead?.clientMobile?.split("-")[1];
      // console.log("values", editCode, editMobile);
      setValues({
        source: editLead?.source || "",
        name: editLead?.name || "",
        clientName: editLead?.clientName || "",
        clientEmail: editLead?.clientEmail || "",
        code: editCode,
        mobile: editMobile,
        type: editLead?.type || "",
        srManager: editLead?.team ? editLead.team.srManager : "",
        whatsapp: editLead?.whatsapp || "",
        assign: editLead?.assign?._id || "",
      });
    }
  }, [id, editLead]);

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
        Leads
      </Typography>
      <Breadcrumbs />
      {auth?.role === "sup_admin" || auth?.role === "sub_admin" ? (
        <AddBulk />
      ) : null}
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
                  Lead Information
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Source"
                    name="source"
                    value={values.source}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.source && touched.source ? (
                    <Box sx={{ color: "red" }}>{errors.source}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Project"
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
                  <TextField
                    label="Client Name"
                    name="clientName"
                    value={values.clientName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.clientName && touched.clientName ? (
                    <Box sx={{ color: "red" }}>{errors.clientName}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} md={6}>
                  <>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Select
                        value={values.code}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        label="Country Code"
                        size="small"
                        name="code"
                        sx={{ minWidth: "4rem" }}
                      >
                        {/* <MenuItem value="1">+1 (USA)</MenuItem>
                        <MenuItem value="44">+44 (UK)</MenuItem>
                        <MenuItem value="91">+91 (IN)</MenuItem>
                        <MenuItem value="971">+971 (UAE)</MenuItem> */}
                        {/* Add more country codes as needed */}
                        {countryCodes.map(({ code, country }) => (
                          <MenuItem key={code} value={code}>
                            +{code} ({country})
                          </MenuItem>
                        ))}
                      </Select>
                      <TextField
                        label="Mobile Number"
                        name="mobile"
                        type="number"
                        value={values.mobile}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Enter mobile number"
                        fullWidth
                        size="small"
                      />
                    </Box>
                    {errors.code && touched.code ? (
                      <Box sx={{ color: "red" }}>{errors.code}</Box>
                    ) : null}
                    {errors.mobile && touched.mobile ? (
                      <Box sx={{ color: "red" }}>{errors.mobile}</Box>
                    ) : null}
                  </>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    value={values.clientEmail}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    label="Email Address"
                    fullWidth
                    name="clientEmail"
                    size="small"
                  />
                  {errors.clientEmail && touched.clientEmail ? (
                    <Box sx={{ color: "red" }}>{errors.clientEmail}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <BasicSelect
                    name="type"
                    label={"Lead Type"}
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
                    value={values.whatsapp}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="whatsapp"
                    label="WhatsApp Number"
                    placeholder="Please enter whatsapp number with country code"
                    fullWidth
                    size="small"
                  />
                  {errors.whatsapp && touched.whatsapp ? (
                    <Box sx={{ color: "red" }}>{errors.whatsapp}</Box>
                  ) : null}
                </Grid>

                {/* <Grid item xs={4}>
                <TextField value={values.c}
                    onChange={handleChange} label="Comments" fullWidth size="small" />
              </Grid> */}

                {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
                  <>
                    <Grid
                      item
                      xs={12}
                      sx={{ fontSize: "1.5rem", fontWeight: 700 }}
                    >
                      Assign To
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <BasicSelect
                        name="srManager"
                        label={"Sr Manager"}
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
                <Grid item xs={6} md={6}>
                  {/* <BasicSelect
            name="agents"
            label={"Agents"}
            // value={values.role}
            // handleChange={handleChange}
            // items={userTypeArr}
          /> */}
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

export default AddLead;
