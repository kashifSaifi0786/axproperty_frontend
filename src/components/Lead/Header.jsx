import { Box, Button } from "@mui/material";
import React from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import LeadDrop from "./LeadDrop";
import { useSelector } from "react-redux";
import { useGetLatestAuthQuery } from "../../store/services/authService";

let style = {
  "@media(max-width: 600px)": {
    fontSize: "13px",
    padding: "5px 20px",
  },
};

const Header = ({ leadType, setLeadType }) => {
  const location = useLocation();
  const isLeadPool = location.pathname === "/lead-pool";
  const { auth } = useSelector((state) => state.auth);
  const { data: user } = useGetLatestAuthQuery(auth?._id);
  // console.log("url", url);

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
          {isLeadPool ? "Lead Pool" : "Lead"}
          <Breadcrumbs />
        </Box>
        {!isLeadPool ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <LeadDrop value={leadType} setValue={setLeadType} />
            <CloseAdvance />
            {(user?.isPoolRestrict === false ||
              auth?.role === "sup_admin" ||
              auth?.role === "sub_admin") && (
              <Link to={`/lead-pool`}>
                <Button variant="contained" color="custom" sx={style}>
                  Lead Pool
                </Button>
              </Link>
            )}
            <Link to={"/leads/addLead"}>
              <Button variant="contained" color="custom" sx={style}>
                Add Leads
              </Button>
            </Link>
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Link to={"/leads"}>
              <Button variant="contained" color="custom" sx={style}>
                View Leads
              </Button>
            </Link>
          </Box>
        )}
      </Box>
    </>
  );
};

export default Header;
