import React, {useState} from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import Divider from '@mui/material/Divider';
//import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const EmailVarification = ({ handleClose }) => {
     const navigate = useNavigate();

    const initialValues = { email: "" }
    const [formValues, setformValues] = useState(initialValues)
    const [formError, setformError] = useState({})

    

    const handleEmailChange = (e) => {
        const { name, value } = e.target
        setformValues({ ...formValues, [name]: value })
    }

    const handleVarification_Email = (e) => {
        e.preventDefault()
        const errors = validate(formValues)
        if (Object.keys(errors)?.length === 0) {
            navigate("/auth/forget")
        }else{
            setformError(errors)
            
        }

    }


    const validate = (values) => {
        const errors = {}
        const regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
        if (!values.email) {
            errors.email = "Email required"
        
        }else if (!regex.test(values.email)){
            errors.email =  "Email is not valide"
        }
       
        return errors
    }

    return (
        <>
            <Box>
                <Typography onClick={handleClose} sx={{textAlign: "right", cursor: "pointer"}}><CloseIcon/></Typography>
                <Typography variant="h5" sx={{ textAlign: "center", fontWeight: "600" }}>Email Varification</Typography>
                <Divider sx={{ backgroundColor: "#FFC857", width: "13rem", margin: "auto" }} />
                <Box sx={{ textAlign: "center ", marginTop: "1rem", width: "21rem" }}>
                    <form onSubmit={handleVarification_Email}>
                        <TextField
                            sx={{ marginTop: "2rem" }}
                            label="Email"
                            size="small"
                            placeholder="Enter Email Address"
                            name="email"
                            value={formValues.email}
                            onChange={handleEmailChange}
                            fullWidth
                            variant="outlined" />
                        <Typography sx={{ color: "red", textAlign: "left", fontSize: "11px" }}>{formError.email}</Typography>
                       
                        <Button
                            type="submit"
                            color="custom"
                            variant="contained"
                            sx={{ mt: "2rem", backgroundColor: "#FFC857", color: "#fff", borderRadius: "5px", width: "11rem" }}
                        >
                            Submit
                        </Button>
                    </form>
                </Box>
            </Box>
        </>
    );
};

export default EmailVarification;
