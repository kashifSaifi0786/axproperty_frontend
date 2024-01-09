import React, { useState } from "react";
import { Box, TextField, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import LoadButton from "../LoadButton";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getMeetings } from "../../store/reducers/meeting";
import { toast } from "react-toastify";
import { getAdvanceSearch } from "../../store/reducers/queryData";

const Conduct = ({ id, followUpId, token, handleClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [remarks, setRemarks] = useState("");
  const { type, exist, query } = useSelector((state) => state.query);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!remarks) {
      setErr("Remarks is required");
      return;
    }

    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(`${Apis.meetingConduct}/${id}`, {
        followUpId,
        remarks,
        token,
      });

      if (exist && type === "meeting") {
        dispatch(
          getAdvanceSearch({
            apiEndpoint: Apis.filterMeetings,
            values: query,
          })
        );
      }

      navigate("/meetings");
      dispatch(getMeetings());
      toast.success(data);
    } catch (err) {
      toast.error(err.response.data);
    }
    setLoading(false);
  };

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          sx={{ textAlign: "center", fontSize: "20px", fontWeight: 700 }}
        >
          Conduct Meeting
        </Typography>
        <Typography>
          <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
        </Typography>
      </Box>
      <Box
        sx={{
          padding: "16px 0px",
          textAlign: "center",
          width: "22rem",
          margin: "auto",
          borderRadius: "6px",
          "@media(max-width: 600px)": {
            width: "inherit",
          },
        }}
      >
        <TextField
          sx={{ marginTop: "2rem" }}
          label="Remarks"
          size="small"
          fullWidth
          placeholder="Remarks"
          name="remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          variant="outlined"
        />
        {err && (
          <Typography
            style={{ color: "red", textAlign: "left", fontSize: "11px" }}
          >
            {err}
          </Typography>
        )}

        <LoadButton
          loading={loading}
          onClick={handleSubmit}
          color="custom"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Save
        </LoadButton>
      </Box>
    </>
  );
};

export default Conduct;
