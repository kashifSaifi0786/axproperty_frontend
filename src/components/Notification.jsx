import React, { useCallback } from "react";
import { Box, Typography, Divider } from "@mui/material";
import { API_AXIOS } from "../http/interceptor";
import Apis from "../utils/apis";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { formatTime } from "../utils/commonMethods";
import { FiberManualRecord } from "@mui/icons-material";
import { setNotifications } from "../store/reducers/auth";
import { useNavigate } from "react-router-dom";

const Notification = ({handleClose}) => {
  const { auth } = useSelector((state) => state.auth);
  const navigate = useNavigate()
  const dispatch = useDispatch();

  
   
  const notificationSeen = async (notifyId, type, dataId) => {
    try {
      const { data } = await API_AXIOS.post(
        `${Apis.notificationSeenById}/${auth?._id}`,
        { notifyId, type, dataId }
      );
      toast.success(data);
      /******check notification type **********/
      if (type === 'lead') {
        navigate(`/leads/${dataId}`)
      } else if (type === 'meeting' ) {
        navigate(`/meetings/${dataId}`)
      } else if (type === 'booking') {
        navigate(`/booking/${dataId}`)
      }
     
      getNotifications();
      handleClose()
      
     
    } catch (err) {
      toast.error(err?.response?.data);
    }
  };

  const getNotifications = useCallback(async () => {
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.getNotificationById}/${auth?._id}`
      );
      dispatch(setNotifications(data));
    } catch (err) {
      console.log(err.response.data);
    }
  }, [auth, dispatch]);

  return (
    <>
      {auth?.notifications?.length > 0 ? (
        <Box
          sx={{
            borderRadius: "5px #FFC857",
            p: { xs: "2px", sm: "1rem" },
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ color: "#000000" }}>Notifications</Typography>
            <Divider
              sx={{
                backgroundColor: "#FFC857",
                width: "70%",
                margin: "0 auto",
              }}
            />
          </Box>
          {auth?.notifications?.map((notification, index) => (
            <React.Fragment key={notification?._id}>
              <Box
                onClick={() => notificationSeen(notification?._id, notification?.type, notification?.dataId)}
                key={index}
                sx={{
                  display: "flex",
                  gap: 2,
                  cursor: "pointer",
                  p: { xs: "2px", sm: "1rem" },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: "50%",
                    width: "46px",
                    height: "46px",
                    backgroundColor: "#BFBFBF",
                    justifyContent: "center",
                    "@media(max-width: 600px)": {
                      width: "25px",
                      height: "25px",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      color: "#fff",
                      fontSize: { xs: "15px", sm: "2rem", md: "1.8rem" },
                      textAlign: "center",
                    }}
                  >
                    {notification?.type?.charAt(0)?.toUpperCase()}
                  </Typography>
                  {!notification?.seen && (
                    <FiberManualRecord
                      sx={{
                        color: "green",
                        fontSize: "0.8rem",
                        position: "absolute",
                        top: 0,
                        right: 0,
                      }}
                    />
                  )}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontSize: { xs: "10px", sm: "18px", md: "1rem" },
                      fontWeight: "700",
                      lineHeight: "25.78px",
                      color: "#000000",
                    }}
                  >
                    {notification?.type}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 4,
                      textAlign: "center",
                    }}
                  >
                    <Typography
                      sx={{ fontSize: { xs: "8px", sm: "18px", md: "14px" } }}
                    >
                      {notification?.message}
                    </Typography>
                    <Typography
                      sx={{
                        lineHeight: "16.41px",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "#000000",
                      }}
                    >
                      {formatTime(notification?.time)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Divider sx={{ backgroundColor: "#131313" }} />
            </React.Fragment>
          ))}
        </Box>
      ) : (
        <Box
          sx={{
            width: "20rem",
            textAlign: "center",
            "@media(max-width: 600px)": {
              width: "15rem",
            },
          }}
        >
          <Typography sx={{ fontSize: "1.2rem", fontWeight: 700 }}>
            Empty
          </Typography>
        </Box>
      )}
    </>
  );
};

export default Notification;
