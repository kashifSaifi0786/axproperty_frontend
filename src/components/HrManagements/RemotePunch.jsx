import { CustomBottom } from "./CustomBottom";
import CheckBox from "./CustomCheckBox";
import React, { useCallback, useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import CustomSelect from "./CustomSelect";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const RemotePunch = ({ openCheck,handleClose}) => {
  const [selected, setSelected] = useState("meeting");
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
      setLoading(true)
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
      toast.success(data?.message);
      if (punchIn) {
        handleClose("openCheck_in");
      } else if (punchOut) {
        handleClose("openCheck_out");
      }
    } catch (err) {
      toast.error(err?.response?.data);
      console.log("error", err);

    }
    setLoading(false)
    // try {
    //   const { data } = await API_AXIOS.post(`${Apis.remotePunch}`, {...formData, selected, coor: currentLocation, type: "punchOut"});
    //   console.log("data", data);
    //   toast.success(data?.message)

    // } catch (err) {
    //   toast.error(err?.response?.data)
    //   console.log("error", err);
    // }
  };

  const disabled =
    (!currentLocation?.lat && !currentLocation?.lng) ||
    (selected === "meeting" && !formData.meetingId) ||
    (selected === "developer" && !formData.developerId);

  return (
    <React.Fragment>
      <Box sx={{ display: "flex", gap: 10, marginTop: "1rem" }}>
        <CheckBox
          label="Meeting"
          checked={selected === "meeting"}
          onChange={() => handleCheckboxChange("meeting")}
        />
        <CheckBox
          label="Developer"
          checked={selected === "developer"}
          onChange={() => handleCheckboxChange("developer")}
        />
      </Box>

      {selected === "meeting" && (
        <CustomSelect
          value={formData.meetingId}
          labelStyle={{ marginTop: "1rem" }}
          name="meetingId"
          handleChange={handleFormChange}
          label="Select Meeting"
          items={
            todayMeeting.length > 0
              ? todayMeeting
              : [{ label: "No Data Found", value: null }]
          }
        />
      )}
      {selected === "developer" && (
        <CustomSelect
          value={formData.developerId}
          labelStyle={{ marginTop: "1rem" }}
          name="developerId"
          handleChange={handleFormChange}
          label="Select Developer"
          items={
            developer.length > 0
              ? developer
              : [{ label: "No Data Found", value: null }]
          }
        />
      )}
      {(currentLocation?.lat && currentLocation?.lng)? (
        <Typography sx={{ color: "green", marginTop: "10px", fontSize: "12px" }}>
          Note: Your live location is detected.
        </Typography>
      ) : (
        <Typography sx={{ color: "red", marginTop: "10px",fontSize: "12px" }}>
          Note: Your live location is not detected
        </Typography>
      )}
      <CustomBottom
        style={{
          marginTop: "2rem",
          width: "40%",
          backgroundColor: disabled ? "#CCCCCC" : "#FFC857",
          "&:hover": {
            backgroundColor: disabled ? "#CCCCCC" : "#FFC857",
          },
          "@media(max-width: 600px)": {
            width: "100%",
          },
        }}
        onClick={handleSubmit}
        loading={loading}
        disabled={disabled}
      >
        Submit
      </CustomBottom>
    </React.Fragment>
  );
};

export default RemotePunch;
