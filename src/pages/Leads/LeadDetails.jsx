import { Box, Button, Grid, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Lead/Header";
import { useDispatch, useSelector } from "react-redux";
import BasicSelect from "../../components/BasicSelect";
import {
  leadTypeObj,
  status,
  statusObj,
  userTypes,
} from "../../utils/menuItems";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { getLeads } from "../../store/reducers/lead";
import { WhatsApp } from "@mui/icons-material";

const LeadDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const lead = useSelector((state) =>
    state.leads.leads.find((lead) => lead._id === id)
  );

  const [values, setValues] = useState({
    status: lead?.status || "",
    statusInfo: lead?.statusInfo || "",
    comments: lead?.comments || "",
  });

  const handleChange = (e) => {
    setValues((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    try {
      const { data } = await API_AXIOS.put(
        `${Apis.leadUpdateById}${lead._id}`,
        values
      );

      dispatch(getLeads());
      toast.success("Lead updated successfully");
      navigate("/leads");
    } catch (err) {
      console.log(err?.response?.data || err);
    }
  };

  return (
    <Box>
      <Header />
      <Box sx={{ bgcolor: "#FCFAFA", p: "1.8rem" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ fontWeight: 700, fontSize: "1.7rem" }}>
            Lead Information
          </Box>
          {auth?._id === lead?.assign?._id && (
            <Link to={`/meetings/addMeeting?type=lead&id=${lead?._id}`}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#BFBFBF",
                  color: "black",
                  fontWeight: "bold",
                  "&:hover": { bgcolor: "#BFBFBF" },
                }}
              >
                Convert to Meeting
              </Button>
            </Link>
          )}
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} sx={{ fontWeight: 300, fontSize: "1.3rem" }}>
            Client Details
          </Grid>
          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Name
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{lead?.name}</Box>
          </Grid>
          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Client Name
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{lead?.clientName}</Box>
          </Grid>
          {lead?.clientMobile && (
            <>
              <Grid item xs={2} sx={{ fontWeight: "bold" }}>
                Mobile Number
              </Grid>
              <Grid
                item
                xs={10}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                : <Box>{lead?.clientMobile}</Box>
              </Grid>
            </>
          )}
          {lead?.clientEmail && (
            <>
              <Grid item xs={2} sx={{ fontWeight: "bold" }}>
                Email Address
              </Grid>
              <Grid
                item
                xs={10}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                : <Box>{lead?.clientEmail}</Box>
              </Grid>
            </>
          )}
          {lead?.whatsapp && (
            <>
              <Grid item xs={2} sx={{ fontWeight: "bold" }}>
                WhatsApp Link
              </Grid>
              <Grid
                item
                xs={10}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                :{" "}
                {/* <Link target="_blank" to={lead?.whatsapp}>
                  <Box sx={{ color: "#25d366" }}>{lead?.whatsapp}</Box>
                </Link> */}
                <Link target="_blank" to={lead?.whatsapp}>
                  <WhatsApp sx={{ color: "#25d366", cursor: "pointer" }} />
                </Link>
              </Grid>
            </>
          )}

          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Type
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{leadTypeObj[lead?.type]}</Box>
          </Grid>

          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Status
          </Grid>
          <Grid
            item
            xs={2}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            :
            {lead?.assign?._id === auth?._id ? (
              <BasicSelect
                name={"status"}
                value={values.status}
                handleChange={handleChange}
                items={status}
                size={"small"}
                sx={{ minWidth: "225px" }}
              />
            ) : (
              <Box>{statusObj[lead?.status]}</Box>
            )}
          </Grid>
          <Grid item xs={8}></Grid>
          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Status Information
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            :{" "}
            {lead?.assign?._id === auth?._id ? (
              <TextField
                name="statusInfo"
                value={values.statusInfo}
                size="small"
                onChange={handleChange}
              />
            ) : (
              <Box>{lead?.statusInfo}</Box>
            )}
          </Grid>
          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Comments
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            :
            {lead?.assign?._id === auth?._id ? (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <TextField
                  name="comments"
                  value={values.comments}
                  size="small"
                  onChange={handleChange}
                />
                <Button
                  variant="contained"
                  color="custom"
                  onClick={handleSubmit}
                >
                  Submit
                </Button>
              </Box>
            ) : (
              <Box>{lead?.comments}</Box>
            )}
          </Grid>
          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Assigned To
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{lead?.assign?.name}</Box>
          </Grid>
          <Grid item xs={2} sx={{ fontWeight: "bold" }}>
            Role
          </Grid>
          <Grid
            item
            xs={10}
            sx={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            : <Box>{userTypes[lead?.assign?.role]}</Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default LeadDetails;
