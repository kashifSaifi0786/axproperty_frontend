import React from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Lead/Header";

import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import LeadDetailsComp from "../../components/Lead/LeadDetailsComp";
import { Box, Tab, Tabs } from "@mui/material";
import AssignedUsers from "../../components/Lead/AssignedUsers";
import { isAdminSrmanager } from "../../utils/menuItems";
import { useSelector } from "react-redux";
import MeetingInfo from "../../components/Lead/MeetingInfo";
dayjs.extend(duration);

const LeadDetails = () => {
  const { id } = useParams();
  const { auth } = useSelector((state) => state.auth);
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Header />
      {isAdminSrmanager.includes(auth?.role) && (
        <Box sx={{ width: "100%", bgcolor: "background.paper" }}>
          <Tabs value={value} onChange={handleChange} centered>
            <Tab label="Lead Info" />
            <Tab label="User Info" />
            {/* <Tab label="Meeting Info" /> */}
          </Tabs>
        </Box>
      )}
      {value === 0 && <LeadDetailsComp id={id} />}
      {value === 1 && <AssignedUsers id={id} />}
      {/* {value === 2 && <MeetingInfo id={id} />} */}
    </>
  );
};

export default LeadDetails;
