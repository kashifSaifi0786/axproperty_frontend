import React, { useState } from "react";
import CustomSelect from "./CustomSelect";
import CustomTextInput from "./CustomInput";
import { CustomBottom } from "./CustomBottom";
import { useParams, useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { Grid, Typography } from "@mui/material";
import SimpleTimePicker from "./SimpleTimePicker";
import dayjs from "dayjs";
import {
  attendaceApi,
  useGetAttendaceDataQuery,
} from "../../store/services/attendance";
import { useDispatch } from "react-redux";

const AttUpdateStatus = ({
  attStatus,
  punchInState,
  punchOutState,
  createdAt,
}) => {
  const dispatch = useDispatch();
  const [status, setSelectedValue] = useState(attStatus ?? "");
  const [loading, setLoading] = useState(false);
  const [punchedIn, setPunchedIn] = useState(
    punchInState ? dayjs(punchInState) : ""
  );
  const [punchedOut, setPunchedOut] = useState(
    punchOutState ? dayjs(punchOutState) : ""
  );
  const navigate = useNavigate();
  const { id } = useParams();
  const [remarks, setRemarks] = useState("");
  const { refetch } = useGetAttendaceDataQuery();
  const date = dayjs(createdAt);

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const updateStatus = [
    { value: "absent", label: "Absent" },
    { value: "present", label: "Present" },
    { value: "halfDay", label: "Half Day" },
    { value: "leave", label: "Leave" },
  ];

  const handleSubmit = async (id) => {
    try {
      setLoading(true);
      const { data } = await API_AXIOS.post(`${Apis.attUpdateStatus}/${id}`, {
        status,
        remarks,
        ...(punchedIn && { punchedIn }),
        ...(punchedOut && { punchedOut }),
      });
      dispatch(attendaceApi.util.invalidateTags(["Attendance"]));
      toast.success(data?.message);
      navigate(-1);
    } catch (err) {
      toast.error(err?.response?.data);
      console.log("error", err);
    }
    setLoading(false);
  };

  return (
    <>
      <CustomSelect
        labelStyle={{ marginTop: "1rem" }}
        value={status}
        handleChange={handleChange}
        label="Select Status"
        items={updateStatus}
      />
      <Grid container rowSpacing={2} columnSpacing={2} mt={1}>
        <Grid item xs={12} sm={6} md={6}>
          <Typography
            sx={{
              color: "#000000",
              fontWeight: "600",
              fontSize: "15px",
              marginBottom: "2px",
              "@media(max-width:600px)": {
                fontSize: "13px",
              },
            }}
          >
            Punch-In
          </Typography>
          <SimpleTimePicker
            value={punchedIn}
            onChange={(newValue) =>
              setPunchedIn(
                dayjs(newValue)
                  .set("date", date.get("date"))
                  .set("month", date.get("month"))
                  .set("year", date.get("year"))
              )
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Typography
            sx={{
              color: "#000000",
              fontWeight: "600",
              fontSize: "15px",
              marginBottom: "2px",
              "@media(max-width:600px)": {
                fontSize: "13px",
              },
            }}
          >
            Punch-Out
          </Typography>
          <SimpleTimePicker
            value={punchedOut}
            onChange={(newValue) =>
              setPunchedOut(
                dayjs(newValue)
                  .set("date", date.get("date"))
                  .set("month", date.get("month"))
                  .set("year", date.get("year"))
              )
            }
          />
        </Grid>
      </Grid>

      <CustomTextInput
        labelStyle={{ marginTop: "2rem" }}
        label={"Remarks"}
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
        placeholder={"Type Here....."}
        multiline={2}
        rows={3}
      />
      <CustomBottom
        style={{
          marginTop: "2rem",
          width: "25%",
          "@media(max-width: 600px)": {
            width: "100%",
          },
        }}
        onClick={() => handleSubmit(id)}
        loading={loading}
      >
        Update
      </CustomBottom>
    </>
  );
};

export default AttUpdateStatus;
