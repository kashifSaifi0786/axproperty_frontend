import { CustomBottom } from "./CustomBottom";
import CheckBox from "./CustomCheckBox";
import React, { useCallback, useEffect, useState } from "react";
import { Box } from "@mui/material";
import CustomSelect from "./CustomSelect";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const RemotePunch = ({ openCheck }) => {
  const [selected, setSelected] = useState("Meeting");
  const [loading, setLoading] = useState(false);
  const [developer, setDeveloper] = useState([]);
  const [todayMeeting, setTodayMeeting] = useState([]);
  const [currentLocation, setCurrentLocation] = useState({});
  const [formData, setFormData] = useState({
    meetingId: "",
    developerId: "",
  });

  const handleCheckboxChange = useCallback((option) => {
    setSelected(option);
  }, []);

  useEffect(() => {
    const getDeveloper = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.getDeveloperOptions}`);
        setDeveloper(data?.options);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    const getTodayMeeting = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.todaysMeetings}`);
        setTodayMeeting(data?.options);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getDeveloper();
    getTodayMeeting();
  }, []);

  const handleFormChange = (e) => {
    setFormData((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setCurrentLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      });
    } else {
      console.log("can not Access");
    }
  }, []);

  const handleSubmit = async () => {
    const punchIn = openCheck.openCheck_in === true;
    const punchOut = openCheck.openCheck_out === true;
    try {
      let type;
      if (punchIn) {
        type = "punchIn";
      } else if (punchOut) {
        type = "punchOut";
      }
      const { data } = await API_AXIOS.post(`${Apis.remotePunch}`, {
        ...formData,
        selected,
        coor: currentLocation,
        type,
      });
      console.log("data", data);
      toast.success(data?.message);
    } catch (err) {
      toast.error(err?.response?.data);
      console.log("error", err);
    }
    // try {
    //   const { data } = await API_AXIOS.post(`${Apis.remotePunch}`, {...formData, selected, coor: currentLocation, type: "punchOut"});
    //   console.log("data", data);
    //   toast.success(data?.message)

    // } catch (err) {
    //   toast.error(err?.response?.data)
    //   console.log("error", err);
    // }
  };

  console.log("openCheck", openCheck);

  return (
    <React.Fragment>
      <Box sx={{ display: "flex", gap: 10, marginTop: "1rem" }}>
        <CheckBox
          label="Meeting"
          checked={selected === "Meeting"}
          onChange={() => handleCheckboxChange("Meeting")}
        />
        <CheckBox
          label="Developer"
          checked={selected === "Developer"}
          onChange={() => handleCheckboxChange("Developer")}
        />
      </Box>

      {selected === "Meeting" && (
        <CustomSelect
          value={formData.meetingId}
          labelStyle={{ marginTop: "1rem" }}
          name="meetingId"
          handleChange={handleFormChange}
          label="Select Meeting"
          items={todayMeeting}
        />
      )}
      {selected === "Developer" && (
        <CustomSelect
          value={formData.developerId}
          labelStyle={{ marginTop: "1rem" }}
          name="developerId"
          handleChange={handleFormChange}
          label="Select Developer"
          items={developer}
        />
      )}
      <CustomBottom
        style={{ marginTop: "2rem", width: "40%" }}
        onClick={handleSubmit}
      >
        Submit
      </CustomBottom>
    </React.Fragment>
  );
};

export default RemotePunch;
