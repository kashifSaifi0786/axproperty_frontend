import { Box, Grid, TextField } from "@mui/material";
import React, { useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import LoadButton from "../../components/LoadButton";
import { useDispatch, useSelector } from "react-redux";
import { API_AXIOS } from "../../http/interceptor";
import { getLeads } from "../../store/reducers/lead";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";

const AddBulk = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [srManager, setSrManager] = useState("");
  const { users } = useSelector((state) => state.users);
  const [loading, setLoading] = useState(false);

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
      console.log(parsedData);
      setLeads(parsedData);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API_AXIOS.post(Apis.leads, {
        data: leads,
        srManager,
        assign: srManager,
      });

      dispatch(getLeads());
      toast.success("Leads addedd successfully");
      navigate("/leads");
    } catch (err) {
      toast.error(err?.response?.data || err);
    }
  };

  return (
    <Box
      sx={{
        p: "2.8rem",
        border: "1px solid",
        borderColor: "custom.main",
        borderRadius: 2,
        bgcolor: "#FCFAFA",
        mb: "1rem",
      }}
    >
      <Grid container spacing={4}>
        <Grid item xs={4}>
          <TextField
            type="file"
            size="small"
            accept=".xlsx, .xls"
            onChange={handleFileChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={4}>
          <BasicSelect
            name="srManager"
            label={"Sr Manager"}
            size="small"
            value={srManager}
            handleChange={(e) => setSrManager(e.target.value)}
            items={filterUsers("sr_manager")}
          />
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
