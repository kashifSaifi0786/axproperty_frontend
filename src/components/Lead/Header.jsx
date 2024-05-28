import { Box, Button, Typography } from "@mui/material";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import BasicSelect from "../BasicSelect";

const Header = () => {
  const [type, setType] = useState("");

  const leadSelect = [
    { value: "callingData", label: "Calling Data" },
    { value: "lead", label: "Lead" },
  ];

  const handleChange = (e) => {
    setType(e.target.value);
  };


  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" } }}>
          Leads
          <Breadcrumbs />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <BasicSelect
            style={{ minWidth: 150 }}
            size="small"
            label={"Select Type"}
            value={type}
            items={leadSelect}
            handleChange={handleChange}
          />
          <CloseAdvance />
          <Link to={"/leads/addLead"}>
            <Button
              variant="contained"
              color="custom"
              sx={{
                "@media(max-width: 600px)": {
                  fontSize: "13px",
                  padding: "5px 20px",
                },
              }}
            >
              Add Leads
            </Button>
          </Link>
        </Box>
      </Box>
    </>
  );
};

export default Header;
