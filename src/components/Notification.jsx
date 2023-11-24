import React from 'react'
import { Box, Typography, Divider } from '@mui/material'
import { API_AXIOS } from "../http/interceptor"
import Apis from '../utils/apis'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

const Notification = () => {
    const { auth } = useSelector(state => state.auth);


    const notificationSeen = async (notifyId) => {
        try {
            const { data } = await API_AXIOS.post(`${Apis.notificationSeenById}/${auth?._id}`, { notifyId })
            toast.success(data)
        } catch (err) {
            toast.error(err.response.data)
        }

    }

    return (
        <>
            {auth?.Notification?.length > 0 ?
                <Box
                    sx={{
                        borderRadius: "5px #FFC857",
                        p: { xs: "2px", sm: "1rem" },
                    }}>
                    <Box sx={{ textAlign: "center" }}>
                        <Typography sx={{ color: "#000000" }}>Today</Typography>
                        <Divider sx={{ backgroundColor: "#FFC857", width: "70%", margin: "0 auto" }} />
                    </Box>
                    {auth?.notifications?.map((message, index) => (
                        <>
                            <Box onClick={() => notificationSeen(message?._id)} key={index} sx={{ display: "flex", gap: 2, cursor: "pointer", p: { xs: "2px", sm: "1rem" } }}>
                                <Box sx={{
                                    borderRadius: "50%", width: "46px", height: "46px", backgroundColor: "#BFBFBF", justifyContent: "center", "@media(max-width: 600px)": {
                                        width: "25px", height: "25px"
                                    }
                                }}>
                                    <Typography sx={{ color: "#fff", fontSize: { xs: "15px", sm: "2rem", md: "1.8rem" }, textAlign: "center" }}>L
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography sx={{ fontSize: { xs: "10px", sm: "18px", md: "1rem" }, fontWeight: "700", lineHeight: "25.78px", color: "#000000" }}>{message?.type}</Typography>
                                    <Box sx={{ display: "flex", justifyContent: 'space-between', gap: 4, textAlign: "center" }}>
                                        <Typography sx={{ fontSize: { xs: "8px", sm: "18px", md: "14px" } }}>{message?.message}</Typography>
                                        <Typography sx={{ lineHeight: "16.41px", fontSize: "11px", fontWeight: "700", color: "#000000" }}>{message?.time}</Typography>
                                    </Box>
                                </Box>
                            </Box>
                            <Divider sx={{ backgroundColor: "#131313" }} />
                        </>
                    )
                    )}
                </Box>
                : <Box sx={{ width: "20rem", textAlign: "center", "@media(max-width: 600px)":{
                      width: "15rem"
                } }}>
                    <Typography sx={{fontSize: "1.2rem", fontWeight: 700}}>Empty</Typography>
                </Box>
            }

        </>
    )
}

export default Notification