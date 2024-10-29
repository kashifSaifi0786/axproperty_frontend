import React, { useState } from "react";
import CustomSelect from "./CustomSelect";
import CustomTextInput from "./CustomInput";
import { CustomBottom } from "./CustomBottom";
import { useParams, useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { Box, Grid, Typography } from "@mui/material";
import SimpleTimePicker from "./SimpleTimePicker";
import dayjs from "dayjs";
import {
  attendaceApi,
  useGetAttendaceDataQuery,
} from "../../store/services/attendance";
import { useDispatch } from "react-redux";
import CustomRadio from "../CustomRadio";
import { LeavePayType, LeaveType, leaveTypeVals } from "../../utils/menuItems";

let commonStyle = {
  color: "#000000",
  fontWeight: "600",
  fontSize: "15px",
  marginBottom: "2px",
  "@media(max-width:600px)": {
    fontSize: "13px",
  },
};

const AttUpdateStatus = ({
  attStatus,
  punchInState,
  punchOutState,
  createdAt,
}) => {
  const dispatch = useDispatch();
  const [status, setSelectedValue] = useState(attStatus ?? "");
  const [loading, setLoading] = useState(false);
  const [payType, setPayType] = useState("");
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
  let leave = "leave";
  let halfDay = "halfDay";

  const handleChange = (event) => {
    const value = event.target.value;
    setSelectedValue(value);
    if (value !== leave && value !== halfDay) {
      setPayType("");
    }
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
        payType: payType,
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

      {[leave, halfDay].includes(status) && (
        <Box sx={{ mt: 1 }}>
          <Typography
            sx={{
              ...commonStyle,
            }}
          >
            Pay Type
          </Typography>
          <CustomRadio
            items={LeavePayType}
            // label={"Pay Type"}
            row
            value={payType}
            name={"payType"}
            handleChange={(e) => setPayType(e.target.value)}
          />
        </Box>
      )}
      <Grid container rowSpacing={2} columnSpacing={2} mt={1}>
        <Grid item xs={12} sm={6} md={6}>
          <Typography
            sx={{
              ...commonStyle,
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
              ...commonStyle,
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
