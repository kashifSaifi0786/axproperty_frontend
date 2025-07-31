import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const IncentiveCard = ({ data, title, id, revenue, project, lead, pay, TIincentive }) => {
  console.log("incentive", data);
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        // mx: "10px",
        // my: "5px",
        // width: "45%",
        width: pay ? "50%" : "full",
        height: pay ? "130px" : "169px",
        borderRadius: "10px",
        border: "1px solid #000000",
        position: "relative",
        padding: "16px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 1,
        my: 2,

        "@media (max-width: 600px)": {
          width: "100%",
          height: "auto",
          padding: "8px",
        },
      }}
    >
      {!pay && (
        <Typography
          variant="body1"
          sx={{
            fontSize: "18px",
            fontWeight: 700,
            lineHeight: "21px",
            textAlign: "left",
            color: "#FFC857",
          }}
        >
          {title || "Calculated"}
        </Typography>
      )}
      {!pay && (
        <>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: "16px",
              display: "flex",
              gap: pay ? 18 : 24,
              width: "100%",
            }}
          >
            <span>Lead Name</span>
            <span>
              <span style={{ marginLeft: "22px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>{lead}</span>
            </span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: "16px",
              display: "flex",
              gap: pay ? 18 : 24,
              width: "100%",
            }}
          >
            <span>{"Project name"}</span>
            <span>
              <span style={{ marginLeft: pay ? "18px" : "10px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>{project}</span>
            </span>
          </Typography>

          {!isNaN(revenue) && (
            <Typography
              variant="body1"
              sx={{
                fontWeight: 500,
                fontSize: "16px",
                display: "flex",
                gap: pay ? 18 : 24,
                width: "100%",
              }}
            >
              <span>Revenue</span>
              <span>
                <span style={{ marginLeft: "42px" }}>:</span>{" "}
                {/* Colon with margin */}
                <span style={{ marginLeft: "10px" }}>{revenue || "N/A"}</span>
              </span>
            </Typography>
          )}

          {!isNaN(TIincentive) && (
            <Typography
              variant="body1"
              sx={{
                fontWeight: 500,
                fontSize: "16px",
                display: "flex",
                gap: pay ? 18 : 24,
                width: "100%",
              }}
            >
              <span>TI Earned</span>
              <span>
                <span style={{ marginLeft: "42px" }}>:</span>{" "}
                {/* Colon with margin */}
                <span style={{ marginLeft: "10px" }}>
                  {TIincentive || "N/A"}
                </span>
              </span>
            </Typography>
          )}
        </>
      )}

      {pay && (
        <>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: "16px",
              display: "flex",
              gap: 10,
              width: "100%",
            }}
          >
            <span>Amount</span>
            <span>
              <span style={{ marginLeft: "22px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>{revenue || "0"}</span>
            </span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: "16px",
              display: "flex",
              gap: 8,
              width: "100%",
            }}
          >
            <span>Date & Time</span>
            <span>
              <span style={{ marginLeft: "4px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>{project}</span>
            </span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: "16px",
              display: "flex",
              gap: 10,
              width: "100%",
            }}
          >
            <span>Paid By</span>
            <span>
              <span style={{ marginLeft: "22px" }}>:</span>{" "}
              {/* Colon with margin */}
              <span style={{ marginLeft: "10px" }}>{lead}</span>
            </span>
          </Typography>
        </>
      )}
      {!pay && (
        <Typography
          variant="body1"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            lineHeight: "14px",
            textAlign: "left",
            color: "#FFC857",
            textDecorationLine: "underline",
            position: "absolute",
            bottom: "28px",
            right: "20px",
            cursor: "pointer",
          }}
          onClick={() => navigate(`/bookings/${id}`)}
        >
          View Details
        </Typography>
      )}
    </Box>
  );
};

export default IncentiveCard;
