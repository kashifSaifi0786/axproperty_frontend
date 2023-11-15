import React, { useState } from "react";

import { Box, Button, TextField, Typography } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LoadButton from "../../components/LoadButton";
import Divider from '@mui/material/Divider';
import { useNavigate } from "react-router-dom";

const Forget = () => {
    const navigate = useNavigate();
    const initialValues = { newPassword: "", confirmPassword: "" }
    const [formValues, setformValues] = useState(initialValues)
    const [formError, setformError] = useState({})



    const handleforgetChange = (e) => {
        const { name, value } = e.target
        setformValues({ ...formValues, [name]: value })
    }

    const handleForget_password = (e) => {
        e.preventDefault()
        const errors = validate(formValues)
        if (!Object.keys(formError).length === 0) {


        } else {
            setformError(errors)

        }

    }


    const validate = (values) => {
        const errors = {}

        if (!values.newPassword) {
            errors.newPassword = "email required"
        }
        if (!values.confirmPassword) {
            errors.confirmPassword = "required confirm password"
        } else if (values.newPassword !== values.confirmPassword) {
            errors.confirmPassword = "confirm password not match"

        }

        return errors
    }

    const handleBack = () => {
        navigate("/auth/Login")
    }

    return (
        <>
            <Box sx={{ padding: "2rem 1rem" }}>
                <Box sx={{
                    textAlign: "center",
                    border: "1px solid #FFC857",
                    width: "25rem",
                    margin: "auto",
                    padding: "1.7rem",
                    borderRadius: "6px",
                    '@media(max-width: 600px)':{
                        width: "inherit",
                        
                    }
                }}>
                    <Box onClick={handleBack} sx={{ display: "flex" }}>
                        <Typography sx={{ textAlign: "left", cursor: "pointer" }}> <ArrowBackIcon /></Typography>
                        <Box><Typography sx={{ fontSize: "9px", margin: "6px", color: "black", fontWeight: "600" }}>Back
                        </Typography>
                            <Divider sx={{ backgroundColor: "black", width: "1.5rem", margin: "auto" }} />
                        </Box>
                    </Box>
                    <Typography variant="h5" sx={{ textAlign: "center", fontWeight: "600" }}>Forget Password</Typography>
                    <Typography sx={{ textAlign: "center", mt: 3, fontWeight: "600" }}>Change Password</Typography>
                    <Divider sx={{ backgroundColor: "#FFC857", width: "11rem", margin: "auto" }} />
                    <Typography sx={{ textAlign: "center", mt: 1, fontSize: "12px" }}>The session will expire within 5 mins</Typography>
                    <Box sx={{ justifyContent: "center", marginTop: "1rem" }}>
                        <form onSubmit={handleForget_password}>
                            <TextField
                                sx={{ marginTop: "2rem" }}
                                label="New Password"
                                size="small"
                                placeholder="Enter New Password"
                                name="newPassword"
                                value={formValues.newPassword}
                                onChange={handleforgetChange}
                                fullWidth
                                variant="outlined" />
                            <Typography sx={{ color: "red", textAlign: "left", fontSize: "11px" }}>{formError.newPassword}</Typography>
                            <TextField
                                sx={{ marginTop: "2rem" }}
                                label=" Confirm Password"
                                size="small"
                                fullWidth
                                placeholder="confirm Your Password"
                                name="confirmPassword"
                                value={formValues.confirmPassword}
                                onChange={handleforgetChange}
                                variant="outlined" />
                            <Typography sx={{ color: "red", textAlign: "left", fontSize: "11px" }}>{formError.confirmPassword}</Typography>
                            <LoadButton
                                type="submit"
                                color="custom"
                                variant="contained"
                            
                            >
                                Submit
                            </LoadButton>
                        </form>
                    </Box>
                </Box>
            </Box>

        </>
    );
};

export default Forget;
