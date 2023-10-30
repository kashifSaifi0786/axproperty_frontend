import { Box, Grid, MenuItem, Select, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import LoadButton from "../../components/LoadButton";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { API_AXIOS } from "../../http/interceptor";
import { LeadSchema } from "../../utils/validation";
import { getLeads } from "../../store/reducers/lead";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import AddBulk from "../../components/Lead/AddBulk";

const AddLead = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.users);
  const { leads } = useSelector((state) => state.leads);
  const { auth } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    name: "",
    mobile: "",
    code: "+971",
    clientName: "",
    clientEmail: "",
    whatsapp: "",
    srManager: "",
  });

  useEffect(() => {
    const lead = leads.find((lead) => lead._id === id);
    if (lead) {
      console.log(lead);
      const [code, mobile] = lead.clientMobile.split("-");
      setValues({
        name: lead.name,
        clientName: lead.clientName,
        clientEmail: lead.clientEmail,
        code,
        mobile,
        srManager: lead.team?.srManager,
        whatsapp: lead.whatsapp,
      });
    }
  }, [id, leads]);

  const filterUsers = (value) => {
    return users
      ?.filter((user) =>
        user.role === value ? { _id: user._id, value: user.name } : null
      )
      .map((user) => ({ value: user._id, label: user.name }));
  };

  return (
    <>
      {auth.role === "sup_admin" || auth.role === "sub_admin" ? (
        <AddBulk />
      ) : null}
      <Box
        sx={{
          p: "2.8rem",
          border: "1px solid",
          borderColor: "custom.main",
          borderRadius: 2,
          bgcolor: "#FCFAFA",
        }}
      >
        <Formik
          initialValues={values}
          enableReinitialize
          validationSchema={LeadSchema}
          onSubmit={async (values) => {
            setLoading(true);
            const { srManager, code, mobile, ...rest } = values;
            try {
              if (id) {
                const { data } = await API_AXIOS.put(
                  `${Apis.leadUpdateById}${id}`,
                  {
                    data: {
                      ...rest,
                      clientMobile: `${code}-${mobile}`,
                    },
                    srManager,
                    assign: srManager,
                  }
                );

                toast.success("Lead Updated successfully");
              } else {
                const { data } = await API_AXIOS.post(Apis.leads, {
                  data: {
                    ...rest,
                    clientMobile: `${code}-${mobile}`,
                  },
                  srManager,
                  assign: srManager,
                });

                toast.success("Lead saved successfully");
              }
              dispatch(getLeads());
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
                <Grid item xs={4}>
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
                <Grid item xs={4}>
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
                <Grid item xs={4}>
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
                        <MenuItem value="+1">+1 (USA)</MenuItem>
                        <MenuItem value="+44">+44 (UK)</MenuItem>
                        <MenuItem value="+971">+971 (UAE)</MenuItem>
                        {/* Add more country codes as needed */}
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
                <Grid item xs={4}>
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
                <Grid item xs={4}>
                  <TextField
                    value={values.whatsapp}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="whatsapp"
                    label="WhatsApp Link"
                    fullWidth
                    size="small"
                  />
                  {errors.whatsapp && touched.whatsapp ? (
                    <Box sx={{ color: "red" }}>{errors.whatsapp}</Box>
                  ) : null}
                </Grid>
                {/* <Grid item xs={4}>
                <BasicSelect
                  name="type"
                  label={"Lead Type"}
                  size="small"
                  // value={values.role}
                  // handleChange={handleChange}
                  // items={userTypeArr}
                />
              </Grid> */}
                {/* <Grid item xs={4}>
                <TextField value={values.c}
                    onChange={handleChange} label="Comments" fullWidth size="small" />
              </Grid> */}

                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Assign To
                </Grid>

                <Grid item xs={4}>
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
                <Grid item xs={4}>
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
