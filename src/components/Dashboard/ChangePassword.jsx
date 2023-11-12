import { Box, Typography, TextField } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import React, { useState } from "react";
import { API_AXIOS } from "../../http/interceptor"
import Apis from "../../utils/apis"
import LoadButton from "../LoadButton";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";



const ChangePassword = ({ handleClose }) => {
    const navigate = useNavigate();
    const { auth } = useSelector(state => state.auth);
    const initialValues = { oldPassword: "", newPassword: "", conformPassword: "" }
    const [formValues, setformValues] = useState(initialValues)
    const [formError, setformError] = useState({})
    const [loading, setLoading] = useState(false);



    const handleChange = (e) => {
        const { name, value } = e.target
        setformValues({ ...formValues, [name]: value })
    }


    const handleChangePassSubmit = async (e) => {
        e.preventDefault()
        const errors = validate(formValues)
        if (Object.keys(errors).length === 0) {
            try {
                setLoading(true)
                const response = await API_AXIOS.post(`${Apis.changePassword}/${auth?._id}`,
                    formValues
                );
               
                if (response?.data) {
                    setLoading(false)
                    toast.success("Change Password successfull")
                    navigate("/auth/Login")

                }
            } catch (error) {
                setLoading(false)
                console.log("err", error)
                toast.error(error.response.data)
            } finally  {
                setLoading(false)
            }

        } else {
            setformError(errors)

        }

    }

    const validate = (values) => {
        const errors = {}
        console.log("valuesnewPassword", values.newPassword)
        if (!values.oldPassword) {
            errors.oldPassword = "old password is required"
        }
        if (!values.newPassword) {
            errors.newPassword = "new password is required"
        } else if (values.newPassword.length < 5) {
            errors.newPassword = "new password must be greater than 5"
        }
        if (!values.conformPassword) {
            errors.conformPassword = "conform password is required"
        } else if (values.newPassword !== values.conformPassword) {
            errors.conformPassword = "conform password not match"

        }
        return errors

    }


    return (
        <>
            <Box sx={{ width: "20rem" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ fontSize: "20px", fontWeight: "700", textAlign: "left", lineHeight: "32.81px" }}>Change Password</Typography>
                    <Typography onClick={handleClose} sx={{ cursor: "pointer" }}> <CloseIcon /></Typography>
                </Box>
                <Box sx={{ textAlign: "center" }}>
                    <form onSubmit={handleChangePassSubmit} >
                        <TextField
                            sx={{ marginTop: "2rem" }}
                            label=" Enter the Old Password"
                            size="small"
                            name="oldPassword"
                            value={formValues.oldPassword}
                            onChange={handleChange}
                            fullWidth
                            variant="outlined" />
                        <Typography sx={{ color: "red", textAlign: "left", fontSize: "11px" }}>{formError.oldPassword}</Typography>
                        <TextField
                            sx={{ marginTop: "2rem" }}
                            label=" Enter New Password"
                            size="small"
                            fullWidth
                            name="newPassword"
                            value={formValues.newPassword}
                            onChange={handleChange}
                            variant="outlined" />
                        <Typography sx={{ color: "red", textAlign: "left", fontSize: "11px" }}>{formError.newPassword}</Typography>
                        <TextField
                            sx={{ marginTop: "2rem" }}
                            label="Conform Your  Password"
                            size="small"
                            name="conformPassword"
                            value={formValues.conformPassword}
                            onChange={handleChange}
                            fullWidth
                            variant="outlined" />
                        <Typography sx={{ color: "red", textAlign: "left", fontSize: "11px" }}>{formError.conformPassword}</Typography>
                        <LoadButton
                            type="submit"
                            color="custom"
                            loading={loading}
                            variant="contained"
                            sx={{ mt: "2rem", backgroundColor: "#FFC857", color: "#fff", width: "8rem", borderRadius: "5px" }}
                        >
                            Save
                        </LoadButton>

                    </form>
                </Box>

            </Box>
        </>

    );
};

export default ChangePassword;
