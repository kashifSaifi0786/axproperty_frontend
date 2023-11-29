import { Box, Button } from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";

const Header = () => {
  const { auth } = useSelector((state) => state.auth);
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >

      {(auth?.role === "manager" || auth?.role === "team_lead") ? (
        <Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" }, marginTop: { xs: "5px", md: "15px" } }}>Teams
          {/* <Breadcrumbs /> */}
        </Box>

      ) : (<Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" }, marginTop: { xs: "5px", md: "15px" } }}>Users
        <Breadcrumbs />
      </Box>)}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          '@media(max-width: 600px)': {
            marginBottom: "10px",
            marginLeft: "-23px"


          }
        }}>
        {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && (
          <>
            <Link to={"/users/addUser"} >
              <Button variant="contained" color="custom"
                sx={{
                  '@media(max-width: 600px)': {
                    fontSize: '9px',
                    padding: '7px 5px',
                  },
                }}
              >
                Add User
              </Button>
            </Link>
            <Link to={"/users/addTeam"}>
              <Button variant="contained" color="custom"
                sx={{
                  '@media(max-width: 600px)': {
                    fontSize: '9px',
                    padding: '7px 5px',
                  },
                }}
              >
                Add Team
              </Button>
            </Link>
          </>
        )}
        <Link to={"/users/teams"}>
          <Button variant="contained" color="custom"
            sx={{
              '@media(max-width: 600px)': {
                fontSize: '9px',
                padding: '7px 5px',
              },
            }}
          >
            View Teams
          </Button>
        </Link>
        {/* <Link to={"/users"}>
          <Button variant="contained" color="custom">
            View User
          </Button>
        </Link> */}
      </Box>
    </Box>
  );
};

export default Header;
