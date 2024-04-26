import React, { useState, useEffect } from "react";
import { Box, Divider, Grid, Typography } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import DetailsHeader from "../../../components/HrManagements/DetailsHeader";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import fileImage from "../../../assets/fileImage.svg";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import ConfirmActionDialog from "../../../components/ConfirmDialog";
import CustomTextInput from "../../../components/HrManagements/CustomInput";
import { useParams, useNavigate } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate } from "../../../utils/commonMethods";
import {
  HrmsStatusObj,
  isAdminSrmanager,
  LeaveTypeObj,
  statusColor,
  userTypes,
} from "../../../utils/menuItems";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const LeaveDetails = () => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const { id } = useParams();
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [leaveDetails, setLeaveDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");
  const [open, setOpen] = useState({
    openApproved: false,
    openRejected: false,
  });

  const handleToggle = (type) => {
    setOpen((prevState) => ({
      ...prevState,
      [type]: !prevState[type],
    }));
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getHrmsLeaveDetails}/${id}`
        );
        setLeaveDetails(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getData();
  }, [id]);

  const handleApprovedAndReject = async (id, type) => {
    if (type === "openApproved" || type === "openRejected") {
      try {
        setLoading(true);
        const { data } = await API_AXIOS.post(
          type === "openApproved"
            ? `${Apis.hrmsLeaveApprove}/${id}`
            : `${Apis.hrmsLeaveReject}/${id}`,
          { remarks }
        );
        toast.success(data?.message);
        navigate("/HrManagement/leaves");
        setOpen((prevState) => ({
          ...prevState,
          [type]: false,
        }));
      } catch (err) {
        toast.error(err.response?.data);
        console.log("err", err);
      }
      setLoading(false);
    }
  };

  const handleReviewClose = () => {
    setOpenImage(false);
    setUrl("");
  };

  const handleReviewOpen = (url) => {
    setUrl(url);
    setOpenImage(true);
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleDeleteToggle = () => {
    setOpenDelete((state) => !state);
  };

  /**********Status Cancel ****************************** */
  const handleStausCancel = async () => {
    try {
      setDeleteLoading(true);
      const { data } = await API_AXIOS.post(`${Apis.hrmsLeaveCancel}/${id}`);
      toast.success(data?.message);
      setOpenDelete(false);
      navigate("/HrManagement/leaves");
    } catch (err) {
      console.log(err);
      toast.error(err.data?.response);
    }
    setDeleteLoading(false);
  };

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <BackBox onClick={handleBack} />
        <CustomBox style={{ border: "1px solid #463812" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              "@media(max-width: 600px)": {
                flexDirection: "column",
                gap: 2,
              },
            }}
          >
            <Box sx={{ display: "flex", gap: 4, alignItems: "center" }}>
              <Typography
                sx={{
                  color: "#222B45",
                  fontSize: "1.5rem",
                  fontWeight: "600",
                  borderBottom: "1px solid #FFC857",
                  width: "fit-content",
                  "@media(max-width: 600px)": {
                    fontSize: "1rem",
                  },
                }}
              >
                Leave Details
              </Typography>
              <Typography sx={{ color: statusColor[leaveDetails?.status] }}>
                ({HrmsStatusObj[leaveDetails?.status]})
              </Typography>
            </Box>
            {/* {auth?.role === "agent" ? null : leaveDetails?.status !==
              "approved" ? (
              <Box sx={{ display: "flex", gap: 1 }}>
                {leaveDetails?.status !== "cancel" && (
                  <>
                    <CustomBottom
                      onClick={() => handleToggle("openApproved")}
                      style={{ padding: "0px 15px" }}
                    >
                      Approve
                    </CustomBottom>
                    <CustomBottom
                      onClick={() => handleToggle("openRejected")}
                      hoverColor={{ background: "none", color: "#FFC857" }}
                      style={{
                        border: "1.5px solid #FFC857",
                        boxShadow: "none",
                        padding: "0px 15px",
                        background: "none",
                        color: "#FFC857",
                      }}
                    >
                      Reject
                    </CustomBottom>
                  </>
                )}
              </Box>
            ) : (
              leaveDetails?.status !== "cancel" && (
                <CustomBottom
                  hoverColor={"#C10404"}
                  style={{ padding: "0px 15px", backgroundColor: "#C10404" }}
                  loading={loading}
                  onClick={handleStausCancel}
                >
                  Cancel
                </CustomBottom>
              )
            )} */}
            {![...isAdminSrmanager, "manager"].includes(auth?.role) ? null : (
              <>
                {leaveDetails?.status !== "cancel" && (
                  <>
                    {leaveDetails?.status !== "approved" ? (
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <CustomBottom
                          onClick={() => handleToggle("openApproved")}
                          style={{ padding: "0px 15px" }}
                        >
                          Approve
                        </CustomBottom>
                        <CustomBottom
                          onClick={() => handleToggle("openRejected")}
                          hoverColor={{ background: "none", color: "#FFC857" }}
                          style={{
                            border: "1.5px solid #FFC857",
                            boxShadow: "none",
                            padding: "0px 15px",
                            background: "none",
                            color: "#FFC857",
                          }}
                        >
                          Reject
                        </CustomBottom>
                      </Box>
                    ) : (
                      <CustomBottom
                        hoverColor={"#C10404"}
                        style={{
                          padding: "0px 15px",
                          backgroundColor: "#C10404",
                        }}
                        loading={loading}
                        onClick={handleDeleteToggle}
                      >
                        Cancel
                      </CustomBottom>
                    )}
                  </>
                )}
              </>
            )}
          </Box>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Personal Details"} />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Name"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName name={leaveDetails?.name || "NA"} />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Role"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName
                name={userTypes[leaveDetails?.user?.role] || "NA"}
              />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Mobile Number"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName name={leaveDetails?.user?.mobile || "NA"} />
            </Grid>
            <Grid item xs={3} md={4}>
              <DetailsSubTitle title={"Email Address"} />
            </Grid>
            <Grid item xs={9} md={8}>
              <DetailsSubTitleName name={leaveDetails?.user?.email || "NA"} />
            </Grid>
            
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Leave Details"} />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Pay Type"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName name={LeaveTypeObj[leaveDetails?.payType]} />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Reason"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName name={leaveDetails?.reason || "NA"} />
            </Grid>

            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Total Days"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName name={leaveDetails?.days || "NA"} />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Start Date"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName
                name={formatDate(leaveDetails?.startDate) || "NA"}
              />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"End Date"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName
                name={formatDate(leaveDetails?.endDate) || "NA"}
              />
            </Grid>
            <Grid item xs={5} md={4}>
              <DetailsSubTitle title={"Remarks"} />
            </Grid>
            <Grid item xs={7} md={8}>
              <DetailsSubTitleName name={leaveDetails?.remarks || "NA"} />
            </Grid>
           
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Leave Supported Documents"} />
            </Grid>
            <Grid item xs={4} md={4}>
              <DetailsSubTitle title={"Attachments"} />
            </Grid>
            <Grid item xs={8} md={8}>
              <DetailsSubTitleName>
                <Box sx={{ display: "flex", gap: 2 }}>
                  {leaveDetails?.attachments?.length > 0
                    ? leaveDetails?.attachments?.map((data) => {
                        return (
                          <img
                            src={data || fileImage}
                            key={data}
                            alt=""
                            style={{
                              width: 35,
                              height: 35,
                              cursor: "pointer",
                              borderRadius: "5px",
                            }}
                            onClick={() => handleReviewOpen(data)}
                          ></img>
                        );
                      })
                    : null}
                </Box>
              </DetailsSubTitleName>
            </Grid>
          </Grid>
          {/* Image view Popup start */}
          <ConfirmDialog open={openImage} handleClose={handleReviewClose}>
            <img
              src={url}
              alt="img"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "5px",
              }}
              loading="Lazy"
            />
          </ConfirmDialog>
          {/* Image view Popup end*/}
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            {leaveDetails?.respondentDetails?.length > 0 && (
              <Grid item xs={12} md={12}>
                <DetailsHeader heading={"Respondent Details"} />
              </Grid>
            )}
            {leaveDetails?.respondentDetails?.map((data, index) => {
              return (
                <React.Fragment key={data._id}>
                  <Grid item xs={5} md={4} mt={2}>
                    <DetailsSubTitle title={"Name"} />
                  </Grid>
                  <Grid item xs={7} md={8} mt={2}>
                    <DetailsSubTitleName name={data?.name || "NA"} />
                  </Grid>
                  <Grid item xs={5} md={4}>
                    <DetailsSubTitle title={"Role"} />
                  </Grid>
                  <Grid item xs={7} md={8}>
                    <DetailsSubTitleName name={userTypes[data?.role] || "NA"} />
                  </Grid>
                  <Grid item xs={5} md={4}>
                    <DetailsSubTitle title={"Remarks"} />
                  </Grid>
                  <Grid item xs={7} md={8}>
                    <DetailsSubTitleName name={data.remarks || "NA"} />
                  </Grid>
                  {index !== leaveDetails?.respondentDetails?.length - 1 && (
                    <Grid item xs={12}>
                      <Divider />
                    </Grid>
                  )}
                </React.Fragment>
              );
            })}
          </Grid>
        </CustomBox>
      </Box>
      <ConfirmDialog
        open={open.openApproved}
        handleClose={() => handleToggle("openApproved")}
      >
        <CommonHeader title={"Leave Application Approved"}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => handleToggle("openApproved")}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <CustomTextInput
          labelStyle={{ marginTop: "2rem" }}
          label={"Remarks"}
          placeholder={"Type Here....."}
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          multiline={2}
          rows={3}
        />
        <CustomBottom
          style={{
            marginTop: "2rem",
            width: "25%",
            "@media(max-width: 600px)": {
              width: "100%",
            },
          }}
          loading={loading}
          onClick={() => handleApprovedAndReject(id, "openApproved")}
        >
          Submit
        </CustomBottom>
      </ConfirmDialog>
      <ConfirmDialog
        open={open.openRejected}
        handleClose={() => handleToggle("openRejected")}
      >
        <Box>
          <CommonHeader title={"Leave Application Rejected"}>
            <CustomBottom
              hoverColor={"#C10404"}
              style={{ backgroundColor: "#C10404", gap: 10 }}
              onClick={() => handleToggle("openRejected")}
            >
              Cancel
            </CustomBottom>
          </CommonHeader>

          <CustomTextInput
            labelStyle={{ marginTop: "2rem" }}
            label={"Remarks"}
            placeholder={"Type Here....."}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            multiline={2}
            rows={3}
          />
          <CustomBottom
            style={{
              marginTop: "2rem",
              width: "25%",
              "@media(max-width: 600px)": {
                width: "100%",
              },
            }}
            loading={loading}
            onClick={() => handleApprovedAndReject(id, "openRejected")}
          >
            Submit
          </CustomBottom>
        </Box>
      </ConfirmDialog>
      <ConfirmActionDialog
        open={openDelete}
        actionButtonLabel={"Cancel"}
        title={"Are you sure you want to cancel Leave"}
        handleConfirm={handleStausCancel}
        handleClose={handleDeleteToggle}
        loading={deleteLoading}
      ></ConfirmActionDialog>
    </>
  );
};

export default LeaveDetails;
