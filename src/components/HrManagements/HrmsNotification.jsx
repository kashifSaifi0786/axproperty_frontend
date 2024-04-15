import React from "react";
import { Box, Typography, Divider} from "@mui/material";


export const HrmsNotification = () => {
  const notificationData = [
    {
      type: "D",
      messagetype: "Leave Request",
      massage: "Lorem Ipsum is simply dummy text of the printing",
      time: "2:10AM",
    },
    {
      type: "A",
      messagetype: "Leave Request",
      massage: "Lorem Ipsum is simply dummy text of the printing",
      time: "3PM",
    },
    {
      type: "D",    
      messagetype: "Leave Request",
      massage: "Lorem Ipsum is simply dummy text of the printing",
      time: "2AM",
    },
  ];

  return (
    <Box
      sx={{
        padding: "0rem 1.5rem",
        width: "600px",
        textAlign: "center",
        justifyContent: "right",
        "@media(max-width: 600px)": {
          width: "fit-content",
          padding: "0rem 0.5rem"
        },
      }}
    >
      <Typography
        sx={{ color: "#463812", fontSize: "25px", fontWeight: "700" }}
      >
        Notification
      </Typography>
      <Divider sx={{ marginTop: "1rem" }}>Today</Divider>
      {notificationData.map((data, index) => {
        return (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              border: "1px solid #A0A0A0",
              borderRadius: "10px",
              padding: 1,
              marginTop: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            <Box sx={{ display: "flex", gap: 2 }}>
              <Box
                sx={{
                  backgroundColor: "#F9837C",
                  padding: "20px 20px",
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography sx={{ color: "#fff", textAlign: "center" }}>
                  {data?.type}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                }}
              >
                <Typography
                  sx={{
                    color: "#463812",
                    fontSize: "14px",
                    fontWeight: "700",
                  }}
                >
                  {data?.messagetype}
                </Typography>
                <Typography
                  sx={{
                    color: "#898989",
                    fontSize: "13px",
                    fontWeight: "400",
                  }}
                >
                  {data?.massage}
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                color: "#898989",
                fontSize: "10px",
                fontWeight: "400",
                width: "fit-content"
              }}
            >
              {data?.time}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
