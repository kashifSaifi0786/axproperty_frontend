import { Box, Divider, Grid } from "@mui/material";
import React from "react";
import { API_AXIOS } from "../../http/interceptor";
import { useGetAssignedHistoryQuery } from "../../store/services/leads";
import DetailsItem from "./DetailsItem";
import { userTypes } from "../../utils/menuItems";
import { formatDate } from "../../utils/commonMethods";
import { useGetLeadDetailsByIdQuery } from "../../store/services/leadDetail";

const AssignedUsers = ({ id = "" }) => {
  const { data = {} } = useGetAssignedHistoryQuery(id);
  const items = data?.data || [];
  const firstItem = items[0] || {};
  const restItems = items?.slice(1);

  return (
    <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
      {/* <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Box sx={{ fontWeight: 700, fontSize: { xs: "1rem", md: "1.7rem" } }}>
          Current Assigned User
        </Box>
      </Box> */}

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
        <DetailsItem title="Name" value={firstItem?.name} />
        <DetailsItem title="Role" value={userTypes[firstItem?.role]} />
        <DetailsItem
          title="Assigned At"
          value={formatDate(firstItem?.assignedAt)}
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
            <DetailsItem title="Name" value={item?.name} />
            <DetailsItem title="Role" value={userTypes[item?.role]} />
            <DetailsItem
              title="Assigned At"
              value={formatDate(item?.assignedAt)}
            />
          </>
        ))}
      </Grid>
    </Box>
  );
};

export default AssignedUsers;
