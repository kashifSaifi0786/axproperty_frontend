import { Typography, Box } from "@mui/material";
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumbs = () => {
  const location = useLocation();
  console.log("location", location)
  let breadcrumbs = [];
  const pathSegments = location.pathname.split("/").filter((segment) => segment !== "");
  pathSegments.forEach((segment, index) => {
    
    const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
    const isLast = index === pathSegments.length - 1;
    const isCurrent = path === location.pathname;

    const linkStyle = {
      textDecoration: "none",
      color: "#FFC857",
      fontWeight: isLast ? "bold" : "normal",
      borderBottom: isCurrent ? "1.5px solid #FFC857" : "none",
    };

    breadcrumbs.push(
      <React.Fragment key={path}>
        <Link to={path} style={linkStyle}>
          {isLast ? segment.charAt(0).toUpperCase() + segment.slice(1) : segment}
        </Link>
        {!isLast && <span style={{ margin: "0 0.5rem", color: "#FFC857" }}>&gt;&gt;</span>}
      </React.Fragment>
    );
  });

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Typography sx={{ whiteSpace: "nowrap", fontSize: "1rem" }}>{breadcrumbs}</Typography>
    </Box>
  );
};

export default Breadcrumbs;
