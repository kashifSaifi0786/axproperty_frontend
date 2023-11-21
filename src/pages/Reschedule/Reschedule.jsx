import React, { useState } from 'react'
import { Box, TextField, Typography } from "@mui/material";
import { Formik } from "formik";
import { DateTimePicker } from "@mui/x-date-pickers";
import LoadButton from '../../components/LoadButton';
import { RescheduleSchema } from "../../utils/validation";
import CloseIcon from '@mui/icons-material/Close';

const Reschedule = ({ title, handleClose }) => {
    const [loading, setLoading] = useState(false)
    const [values, setValues] = useState({
        scheduleDate: "",
        location: "",
        remarks: ""
    });
    return (
        <>
            <Typography sx={{ textAlign: "right", }}>
                <CloseIcon onClick={handleClose}
                    sx={{ cursor: "pointer" }} />
            </Typography>
            <Typography sx={{ textAlign: "center", fontSize: "20px", fontWeight: 700 }}>{title}</Typography>
            <Box sx={{
                padding: "16px 0px",
                textAlign: "center",
                width: "22rem",
                margin: "auto",
                borderRadius: "6px",
                "@media(max-width: 600px)": {
                    width: "inherit",
                },
            }}>
                <Formik
                    initialValues={values}
                    validationSchema={RescheduleSchema}
                    onSubmit={async (values) => {

                        try {

                        } catch (err) {

                        }
                        console.log(values)
                    }}
                >
                    {({ values, errors, touched, setFieldValue, handleChange, handleBlur, handleSubmit }) => (
                        <form onSubmit={handleSubmit}>
                            <DateTimePicker
                                disablePast
                                value={values.scheduleDate}
                                onChange={(newValue) =>
                                    setFieldValue("scheduleDate", newValue)
                                }
                                onBlur={handleBlur}
                                sx={{ width: "100%" }}
                                slotProps={{
                                    field: {
                                        size: "small",
                                    },
                                }}
                            />
                            {errors.scheduleDate && touched.scheduleDate && (
                                <Typography style={{ color: "red", textAlign: "left", fontSize: "11px" }}>{errors.scheduleDate}</Typography>
                            )}
                            <TextField
                                sx={{ marginTop: "2rem" }}
                                label="Location"
                                size="small"
                                name="location"
                                value={values.location}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                fullWidth
                                placeholder="Location"
                                variant="outlined"
                            />
                            {errors.location && touched.location && (
                                <Typography style={{ color: "red", textAlign: "left", fontSize: "11px" }}>{errors.location}</Typography>
                            )}

                            <TextField
                                sx={{ marginTop: "2rem" }}
                                label="Remarks"
                                size="small"
                                fullWidth
                                placeholder="Remarks"
                                name="remarks"
                                value={values.remarks}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="outlined"
                            />
                            {errors.remarks && touched.remarks && (
                                <Typography style={{ color: "red", textAlign: "left", fontSize: "11px" }}>{errors.remarks}</Typography>
                            )}

                            <LoadButton
                                loading={loading}
                                type="submit"
                                color="custom"
                                variant="contained"
                                sx={{ mt: 2 }}
                            >
                                Save
                            </LoadButton>
                        </form>
                    )}
                </Formik>
            </Box>
        </>
    )
}

export default Reschedule