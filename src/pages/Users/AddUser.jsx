import { Box, Button, Grid, TextField } from "@mui/material";
import React from "react";
import Header from "../../components/User/Header";

const AddUser = () => {
  return (
    <>
      <Header />
      <Box
        sx={{
          p: "2.8rem",
          border: "1px solid",
          borderColor: "custom.main",
          borderRadius: 2,
          bgcolor: "#FCFAFA",
        }}
      >
        <Grid container rowSpacing={6} columnSpacing={4}>
          <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
            User Information
          </Grid>
          <Grid item xs={4}>
            <TextField label="Name" fullWidth />
          </Grid>
          <Grid item xs={4}>
            <TextField label="Email Address" fullWidth />
          </Grid>
          <Grid item xs={4}>
            <TextField label="Role" fullWidth />
          </Grid>
          <Grid item xs={4}>
            <Button variant="contained" color="custom">
              Create User
            </Button>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUser;
