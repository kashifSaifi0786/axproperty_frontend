import { Box, Divider, Grid } from "@mui/material";
import React from "react";
import { useGetAssignedHistoryQuery } from "../../store/services/leads";
import DetailsItem from "./DetailsItem";
import { userTypes } from "../../utils/menuItems";
import { formatDate, formatTime } from "../../utils/commonMethods";

const AssignedUsers = ({ id = "" }) => {
  const { data = {} } = useGetAssignedHistoryQuery(id);
  const items = data?.data || [];
  const firstItem = items[0] || {};
  const restItems = items?.slice(1);

  return (
    <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
      <Grid container spacing={2}>
        <Grid
          item
          xs={12}
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            my: 2,
          }}
        >
          Current Assigned User
        </Grid>
        <DetailsItem
          title="Name"
          value={`${firstItem?.name} (${userTypes[firstItem?.role]})`}
          additional={firstItem?.additional}
        />
        {/* <InfoOutlined /> */}
        <DetailsItem
          title="Assigned By"
          value={`${firstItem?.assignByName || ""} (${
            userTypes[firstItem?.assignByRole] || ""
          })`}
        />
        <DetailsItem
          title="Assigned At"
          value={`${formatDate(firstItem?.assignedAt)} ${formatTime(
            firstItem?.assignedAt
          )}`}
        />

        <Grid
          item
          xs={12}
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1rem", md: "1.7rem" },
            my: 2,
          }}
        >
          Previous Assigned User(s)
        </Grid>
        {restItems?.map((item, index) => (
          <>
            {index !== 0 && (
              <Grid item xs={12}>
                <Divider />
              </Grid>
            )}
            <DetailsItem
              title="Name"
              value={`${item?.name} (${userTypes[item?.role]})`}
              additional={item?.additional}
            />
            <DetailsItem
              title="Assigned By"
              value={`${item?.assignByName || ""} (${
                userTypes[item?.assignByRole] || ""
              })`}
            />
            <DetailsItem
              title="Assigned At"
              value={`${formatDate(item?.assignedAt)} ${formatTime(
                item?.assignedAt
              )}`}
            />
          </>
        ))}
      </Grid>
    </Box>
  );
};

export default AssignedUsers;
