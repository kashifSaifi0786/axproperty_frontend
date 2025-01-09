import React from "react";
import { Box, Typography } from "@mui/material";

const IncentiveCard = ({ data, title, revenue, project, lead, pay }) => {
  console.log("incentive", data);
  return (
    <Box
      sx={{
        // mx: "10px",
        // my: "5px",
        // width: "45%",
        width: pay ? "70%" : "full",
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
        <span>Project name</span>
        <span>
          <span style={{ marginLeft: "10px" }}>:</span>{" "}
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
          }}
        >
          View Details
        </Typography>
      )}
    </Box>
  );
};

export default IncentiveCard;

// import React from "react";
// import { Box, Typography } from "@mui/material";

// const IncentiveCard = ({ data, title, revenue, project, lead, pay }) => {
//   console.log("incentive", data);

//   return (
//     <Box
//       sx={{
//         width: pay ? "70%" : "full",
//         height: pay ? "130px" : "169px",
//         borderRadius: "10px",
//         border: "1px solid #000000",
//         position: "relative",
//         padding: "16px",
//         boxSizing: "border-box",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "flex-start",
//         gap: 1,
//         "@media (max-width: 600px)": {
//           width: "100%",
//           height: "auto",
//           padding: "8px",
//         },
//       }}
//     >
//       {!pay && (
//         <Typography
//           variant="body1"
//           sx={{
//             fontSize: "18px",
//             fontWeight: 700,
//             lineHeight: "21px",
//             textAlign: "left",
//             color: "#FFC857",
//           }}
//         >
//           {title || "Calculated"}
//         </Typography>
//       )}

//       {data?.bookings?.map((item, index) => (
//         <React.Fragment key={index}>
//           {/* {item?.bookings?.map((booking, bookingIndex) => ( */}
//           {/* <React.Fragment key={index}> */}
//           <Typography
//             variant="body1"
//             sx={{
//               fontWeight: 500,
//               fontSize: "16px",
//               display: "flex",
//               gap: pay ? 18 : 24,
//               width: "100%",
//             }}
//           >
//             <span
//               style={{
//                 fontWeight: "400px",
//               }}
//             >
//               Lead Name
//             </span>
//             <span>
//               <span style={{ marginLeft: "20px" }}>:</span>{" "}
//               <span
//                 style={{
//                   marginLeft: "10px",
//                   // fontFamily: "Roboto",
//                   fontWeight: "300px",
//                 }}
//               >
//                 {item?.bookingId?.clientName || "N/A"}
//               </span>
//             </span>
//           </Typography>

//           <Typography
//             variant="body1"
//             sx={{
//               fontWeight: 500,
//               fontSize: "16px",
//               display: "flex",
//               gap: pay ? 18 : 24,
//               width: "100%",
//             }}
//           >
//             <span>Project Name</span>
//             <span>
//               <span style={{ marginLeft: "6px" }}>:</span>{" "}
//               <span style={{ marginLeft: "10px" }}>
//                 {item?.bookingId?.projectName || "N/A"}
//               </span>
//             </span>
//           </Typography>

//           <Typography
//             variant="body1"
//             sx={{
//               fontWeight: 500,
//               fontSize: "16px",
//               display: "flex",
//               gap: pay ? 18 : 24,
//               width: "100%",
//             }}
//           >
//             <span>Revenue</span>
//             <span>
//               <span style={{ marginLeft: "40px" }}>:</span>{" "}
//               <span style={{ marginLeft: "10px" }}>
//                 {item?.revenue || "N/A"}
//               </span>
//             </span>
//           </Typography>
//           {/* ))} */}
//         </React.Fragment>
//       ))}

//       {!pay && (
//         <Typography
//           variant="body1"
//           sx={{
//             fontSize: "14px",
//             fontWeight: 600,
//             lineHeight: "14px",
//             textAlign: "left",
//             color: "#FFC857",
//             textDecorationLine: "underline",
//             position: "absolute",
//             bottom: "28px",
//             right: "20px",
//           }}
//         >
//           View Details
//         </Typography>
//       )}
//     </Box>
//   );
// };

// export default IncentiveCard;
