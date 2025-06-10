import { Box, Grid, TextField } from "@mui/material";
import React, { useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import LoadButton from "../../components/LoadButton";
import { useDispatch, useSelector } from "react-redux";
import { API_AXIOS } from "../../http/interceptor";
import lead from "../../store/reducers/lead";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import { leadType, status } from "../../utils/menuItems";
import { leadsApi } from "../../store/services/leads";

const AddBulk = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [srManager, setSrManager] = useState("");
  const { users } = useSelector((state) => state.users);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState({});

  const filterUsers = (value) => {
    return users
      ?.filter((user) =>
        user.role === value ? { _id: user._id, value: user.name } : null
      )
      .map((user) => ({ value: user._id, label: user.name }));
  };

  const handleFileChange = (e) => {
    const reader = new FileReader();
    reader.readAsBinaryString(e.target.files[0]);
    reader.onload = (e) => {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const parsedData = XLSX.utils.sheet_to_json(sheet);
      setLeads(parsedData);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validation(leads, srManager);
    if (Object.keys(err).length !== 0) {
      setErr(err);
      return;
    }
    setLoading(true);
    const updatedData = leads.map((lead) => ({
      ...lead,
      source: lead?.Source,
      comments: lead?.Comments,
      type: leadType.filter((type) => type.label === lead.Type)?.[0]?.value,
      status: status.filter((st) => st.label === lead.Status)?.[0]?.value,
      whatsapp: `https://wa.me/${lead.clientMobile?.replace("-", "")}`,
    }));

    try {
      await API_AXIOS.post(Apis.leads, {
        data: updatedData,
        srManager,
        assign: srManager,
      });

      dispatch(leadsApi.util.invalidateTags(["Leads"]));
      toast.success("Leads addedd successfully");
      navigate("/leads");
    } catch (err) {
      toast.error(err?.response?.data || err);
    }

    setLoading(false);
  };

  const validation = (leads, srManager) => {
    let err = {};
    if (leads.length !== 0 && srManager) {
      return {};
    }
    if (leads.length === 0) {
      err = { leads: "Leads are required" };
    } else {
      err = { leads: null };
    }
    if (!srManager) {
      err = { ...err, srManager: "Sr Manger is required" };
    } else {
      err = { ...err, srManager: null };
    }

    return err;
  };

  return (
    <Box
      sx={{
        p: "2.8rem",
        marginTop: "1rem",
        border: "1px solid",
        borderColor: "custom.main",
        borderRadius: 2,
        bgcolor: "#FCFAFA",
        mb: "1rem",
        "@media(max-width: 600px)": {
          p: "18px",
        },
      }}
    >
      <Grid container spacing={4}>
        <Grid item xs={12} sm={4}>
          <TextField
            type="file"
            size="small"
            accept=".xlsx, .xls "
            onChange={handleFileChange}
            fullWidth
          />
          {err.leads ? <Box sx={{ color: "red" }}>{err.leads}</Box> : null}
        </Grid>
        <Grid item xs={12} sm={4}>
          <BasicSelect
            name="srManager"
            label={"Sr Manager"}
            size="small"
            value={srManager}
            handleChange={(e) => setSrManager(e.target.value)}
            items={filterUsers("sr_manager")}
          />
          {err.srManager ? (
            <Box sx={{ color: "red" }}>{err.srManager}</Box>
          ) : null}
        </Grid>
        <Grid item xs={2}>
          <LoadButton
            loading={loading}
            onClick={handleSubmit}
            variant="contained"
            color="custom"
          >
            Submit
          </LoadButton>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AddBulk;
