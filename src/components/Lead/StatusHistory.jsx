import { Box, Divider, Grid } from "@mui/material";
import React from "react";
import DetailsItem from "./DetailsItem";
import { statusObj, userTypes } from "../../utils/menuItems";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { useGetStatusHistoryQuery } from "../../store/services/leads";

const StatusHistory = ({ id = "" }) => {
  const { data = {} } = useGetStatusHistoryQuery(id);
  const items = data?.data || [];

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
          Logs
        </Grid>
        {items?.map((item, index) => (
          <>
            {index !== 0 && (
              <Grid item xs={12}>
                <Divider />
              </Grid>
            )}
            <DetailsItem
              title="Name"
              value={`${item?.name} (${userTypes[item?.role]})`}
            />
            {item.to && (
              <DetailsItem title="Status To" value={statusObj[item.to]} />
            )}
            {item.from && (
              <DetailsItem title="Status From" value={statusObj[item.from]} />
            )}
            {item.commentTo && (
              <DetailsItem title="Comment To" value={item.commentTo} />
            )}
            {item.commentFrom && (
              <DetailsItem title="Comment From" value={item.commentFrom} />
            )}

            <DetailsItem
              title="Changed At"
              value={`${formatDate(item?.createdAt)} ${formatTime(
                item?.createdAt
              )}`}
            />
          </>
        ))}
      </Grid>
    </Box>
  );
};

export default StatusHistory;
