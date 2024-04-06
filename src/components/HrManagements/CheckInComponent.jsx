import { CustomBottom } from "./CustomBottom";
import CheckBox from "./CustomCheckBox";
import React, { useCallback, useEffect, useState } from "react";
import { Box } from "@mui/material";
import CustomSelect from "../../components/HrManagements/CustomSelect";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import {toast} from "react-toastify"

const CheckInComponent = () => {
  const [selected, setSelected] = useState("Meeting");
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
    try {
      const { data } = await API_AXIOS.post(`${Apis.remotePunch}`, {...formData, selected, coor: currentLocation, type: "punchOut"});

      console.log("data", data);
      toast.success(data?.message)
      
    } catch (err) {
      toast.error(err?.response?.data)
      console.log("error", err);
    }
  };

  console.log("formData", formData)
 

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

export default CheckInComponent;
