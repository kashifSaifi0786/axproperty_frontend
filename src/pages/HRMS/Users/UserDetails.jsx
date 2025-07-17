import React, { useCallback, useEffect, useState } from "react";
import { Box, CircularProgress, IconButton, Typography } from "@mui/material";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import DetailsHeader from "../../../components/HrManagements/DetailsHeader";
import { Grid } from "@mui/material";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { Link, useNavigate } from "react-router-dom";
import fileImage from "../../../assets/fileImage.svg";
import { useParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import {
  activeStatusObj,
  HrmsStatusObj,
  isAdmin,
  relationType,
  statusColor,
  userTypes,
  visaType,
} from "../../../utils/menuItems";
import { toast } from "react-toastify";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";
import ConfirmActionDialog from "../../../components/ConfirmDialog";
import { checkPermission, formatDate } from "../../../utils/commonMethods";
import { ArrowBack, Delete, DeleteOutline, Edit } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import LeaveItem from "../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import UserAdvanceLeave from "../../../components/HrManagements/User/UserAdvanceLeave";
import BasicDialog from "../../../components/BasicDialog";
import { updatePoolRestriction } from "../../../store/reducers/user";
import { useUserPermission } from "../../../hooks/user";

let buttonStyle = {
  border: "1.5px solid #FFC857",
  boxShadow: "none",
  padding: "0px 15px",
  background: "none",
  color: "#FFC857",
};

let displayFlex = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const [userDetails, setUserDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [openAdvance, setOpenAdvance] = useState(false);

  const dispatch = useDispatch();
  const [isPoolRestricted, setIsPoolRestricted] = useState(
    userDetails?.isPoolRestrict || false
  );

  const handleGoBack = () => {
    window.history.back();
  };

  const handleSendtoUpdate = () => {
    navigate(`/HrManagement/userUpdate?id=${id}`);
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await API_AXIOS.get(
          `${Apis.getHrmsUserDetails}/${id}`
        );
        setUserDetails(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getData();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  const handleApprovedAccept = async (id) => {
    try {
      setLoading(true);
      const { data } = await API_AXIOS.post(`${Apis.hrmsUserApprove}/${id}`);
      toast.success(data?.message);
      navigate("/HrManagement/users");
    } catch (err) {
      console.log("err", err);
      toast.error(err?.response.data);
    }
    setLoading(false);
  };

  const handleReviewClose = useCallback(() => {
    setOpenImage(false);
    setUrl("");
  }, []);

  const handleReviewOpen = useCallback((url) => {
    setUrl(url);
    setOpenImage(true);
  }, []);

  const handleDeleteToggle = () => {
    setOpenDelete((state) => !state);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await API_AXIOS.delete(`${Apis.users}/${id}`);
      handleDeleteToggle();
      navigate("/HrManagement/users");
    } catch (err) {
      toast.error(err?.response?.data);
    }
    setDeleteLoading(false);
  };

  useEffect(() => {
    setIsPoolRestricted(userDetails?.isPoolRestrict || false);
  }, [userDetails]);

  const handleSwitchChange = async () => {
    const newValue = !isPoolRestricted;
    setIsPoolRestricted(newValue);

    try {
      await dispatch(
        updatePoolRestriction({ userId: id, isPoolRestrict: newValue })
      );
      toast.success("Pool restriction updated successfully");
    } catch (error) {
      toast.error("Failed to update");
      setIsPoolRestricted(!newValue); // Revert state on failure
    }
  };

  const handleDeviceDelete = async () => {
    setDeleteLoading(true);
    try {
      const { data } = await API_AXIOS.post(`${Apis.deleteDevices}/${id}`, {
        devices: [],
      });
      toast.success(data?.message);
      window.location.reload();
    } catch (err) {
      toast.error(err?.response?.data);
    }
    setDeleteLoading(false);
  };

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <Box
        sx={{
          ...displayFlex,
          mb: 2,
        }}
      >
        {/* back button */}
        <Box
          sx={{
            ...displayFlex,
            gap: 1,
            borderBottom: 1,
            pr: 1,
            cursor: "pointer",
          }}
          onClick={handleGoBack}
        >
          <ArrowBack sx={{ color: "#463812" }} />
          Back
        </Box>
        <Box>
          {/* actions */}
          {checkPermission(perm, "Users", "delete", auth?.role) && (
            <DeleteOutline
              color="custom"
              sx={{ cursor: "pointer" }}
              onClick={handleDeleteToggle}
            />
          )}
          {checkPermission(perm, "Users", "edit", auth?.role) && (
            <Link to={`/UserApplication?id=${id}`}>
              <Edit color="custom" sx={{ ml: 2, cursor: "pointer" }} />
            </Link>
          )}
        </Box>
      </Box>

      <CustomBox
        style={{
          p: 3,
          border: "0.2px solid #463812",
          "@media(max-width: 600px)": {
            p: 2,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            "@media(max-width: 600px)": {
              flexDirection: "column",
              gap: 2,
              justifyContent: "center",
              display: "flex",
            },
          }}
        >
          <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
            <Typography
              sx={{
                color: "#222B45",
                fontSize: "1.5rem",
                fontWeight: "600",
                borderBottom: "1px solid #FFC857",
                width: "fit-content",
                "@media(max-width: 900px)": {
                  fontSize: "20px",
                  "@media(max-width: 600px)": {
                    fontSize: "20px",
                  },
                },
              }}
            >
              User Details
            </Typography>
            <Typography
              style={{
                color: statusColor[userDetails?.status],
                "@media(max-width:600px)": {
                  fontSize: "13px",
                },
              }}
            >
              ({HrmsStatusObj[userDetails?.status]})
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 1,
              textAlign: "center",
              "@media(max-width: 600px)": {
                justifyContent: "space-between",
              },
            }}
          >
            <Link to={`/HrManagement/userPermission/${id}`}>
              <CustomBottom
                hoverColor={{ background: "none", color: "#FFC857" }}
                style={buttonStyle}
              >
                Permissions
              </CustomBottom>
            </Link>

            {/* {(auth?.role === "sup_admin" || auth?.role === "sub_admin") && ( */}
            <>
              {checkPermission(
                perm,
                "Users",
                "approveRejectUsers",
                auth?.role
              ) &&
                userDetails?.status !== "approved" && (
                  <CustomBottom
                    style={{
                      padding: "0px 15px",
                      // "@media(max-width: 600px)": {
                      //   fontSize: "10px",
                      // },
                    }}
                    loading={loading}
                    onClick={() => handleApprovedAccept(id)}
                  >
                    Accept
                  </CustomBottom>
                )}
              {checkPermission(
                perm,
                "Users",
                "emailNotifications",
                auth?.role
              ) && (
                <CustomBottom
                  onClick={handleSendtoUpdate}
                  hoverColor={{ background: "none", color: "#FFC857" }}
                  style={buttonStyle}
                >
                  Send For Update
                </CustomBottom>
              )}
            </>
            {/* )} */}
          </Box>
        </Box>
        {checkPermission(perm, "Users", "leadPoolAccess", auth?.role) && (
          <Grid
            item
            xs={12}
            md={12}
            sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2 }}
          >
            <DetailsSubTitle
              title={"Lead Pool Restriction"}
              sx={{ fontWeight: "bold" }}
            />
            {/* <Switch checked={isPoolRestricted} onChange={handleSwitchChange} /> */}
            {isPoolRestricted ? (
              <img
                src="/on.svg"
                alt="On Image"
                width="50px"
                height="50px"
                style={{ cursor: "pointer" }} // Add cursor pointer here
                onClick={handleSwitchChange} // Call handleSwitchChange on click
              />
            ) : (
              <img
                src="/off.svg"
                alt="Off Image"
                width="50px"
                height="50px"
                style={{ cursor: "pointer" }} // Add cursor pointer here
                onClick={handleSwitchChange} // Call handleSwitchChange on click
              />
            )}
          </Grid>
        )}

        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid
            item
            xs={12}
            md={12}
            sx={{ display: "flex", alignItems: "center", gap: 1 }}
          >
            <>
              <DetailsHeader heading={"Personal Details"} />
              {checkPermission(perm, "Users", "edit", auth?.role) && (
                <Link to={`/HrManagement/addUser?id=${id}`}>
                  <Edit color="custom" sx={{ ml: 2, cursor: "pointer" }} />
                </Link>
              )}
            </>
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Name"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={`${userDetails?.name || "NA"}  ${
                userDetails?.lastName || ""
              }`}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Role"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName name={userTypes[userDetails?.role] || "NA"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Mobile Number"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName name={userDetails?.mobile || "NA"} />
          </Grid>
          <Grid item xs={4.5} md={4}>
            <DetailsSubTitle title={"Email Address"} />
          </Grid>
          <Grid item xs={7.5} md={8}>
            <DetailsSubTitleName name={userDetails?.email} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"D.O.B"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.DOB ? formatDate(userDetails?.DOB) : "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Date of Joining"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={
                userDetails?.dateOfJoining
                  ? formatDate(userDetails?.dateOfJoining)
                  : "NA"
              }
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Salary"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName name={userDetails?.salary || "NA"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Employee Code"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName name={userDetails?.empCode || "NA"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Active Status"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={activeStatusObj[userDetails?.activeStatus] || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Date of Joining"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={
                userDetails?.exitDate ? formatDate(userDetails?.exitDate) : "NA"
              }
            />
          </Grid>
          {checkPermission(perm, "Users", "deviceLoginAccess", auth?.role) &&
            userDetails?.devices?.length > 0 && (
              <>
                <Grid item xs={5} md={4}>
                  <DetailsSubTitle title={"Devices ID"} />
                </Grid>
                <Grid
                  item
                  xs={7}
                  md={8}
                  container
                  alignItems="center"
                  spacing={1}
                >
                  <Grid item>
                    <DetailsSubTitleName name={userDetails?.devices || "NA"} />
                  </Grid>
                  <Grid item>
                    <IconButton
                      sx={{
                        width: "25px",
                        height: "25px",
                        ml: "4px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                      onClick={handleDeviceDelete}
                    >
                      {deleteLoading ? (
                        <CircularProgress size={"2rem"} />
                      ) : (
                        <Delete />
                      )}
                    </IconButton>
                  </Grid>
                </Grid>
              </>
            )}
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid
            item
            xs={12}
            md={12}
            sx={{ display: "flex", alignItems: "center", gap: 1 }}
          >
            <DetailsHeader heading={"Leaves Information"} />
            {checkPermission(
              perm,
              "Leaves",
              "addAdvanceLeaves",
              auth?.role
            ) && (
              <Edit
                color="custom"
                sx={{ ml: 2, cursor: "pointer" }}
                onClick={() => setOpenAdvance(true)}
              />
            )}
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Total Leaves"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName name={userDetails?.totalLeaves || "0"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Used Leaves"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName name={userDetails?.usedLeaves || "0"} />
          </Grid>
          <LeaveItem
            lable="Advance Leaves"
            value={userDetails?.advanceLeaves}
          />
          <LeaveItem
            lable="Used Advance Leaves"
            value={userDetails?.usedAdvanceLeaves}
          />
          <BasicDialog
            open={openAdvance}
            title={"Set Advance Leaves"}
            handleClose={() => setOpenAdvance(false)}
            showCancel
          >
            <UserAdvanceLeave
              id={userDetails?._id}
              setUser={setUserDetails}
              handleClose={() => setOpenAdvance(false)}
            />
          </BasicDialog>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid item xs={12} md={12}>
            <DetailsHeader heading={"Current Address"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Address"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.currentAddress?.currentAdd || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"City"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.currentAddress?.currentCity || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Country"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.currentAddress?.currentCountry || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Post Code"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.currentAddress?.currentPostCode || "NA"}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid item xs={12} md={12}>
            <DetailsHeader heading={"Permanent Address"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Address"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.permAddress?.permAdd || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"City"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.permAddress?.permCity || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Country"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.permAddress?.permCountry || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Post Code"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.permAddress?.permPostCode || "NA"}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid item xs={12} md={12}>
            <DetailsHeader heading={"Bank Details"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Bank Name"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.bankDetails?.bankName || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Name on Bank A/C"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.bankDetails?.nameOnBank || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"IBAN"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.bankDetails?.sortCode || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Account Number"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.bankDetails?.accountNumber || "NA"}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid item xs={12} md={12}>
            <DetailsHeader heading={"Emergency Contact"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Name"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.emergency?.egcName || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Mobile Number"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.emergency?.egcMobile || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Relation"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={relationType[userDetails?.emergency?.egcRelation] || "NA"}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
          <Grid item xs={12} md={12}>
            <DetailsHeader heading={"ID Proof"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Passport Number"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={userDetails?.passport?.passNumber || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Issue Date"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={formatDate(userDetails?.passport?.passDateOfIssue) || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Expiry Date"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={formatDate(userDetails?.passport?.passExpiry) || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Visa Type"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={visaType[userDetails?.visa?.vType] || "NA"}
            />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Visa Expiry Date"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName
              name={formatDate(userDetails?.visa?.vExpiry) || "NA"}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={5} columnSpacing={4} mt={3}>
          <Grid item xs={12} md={12}>
            <DetailsHeader heading={"Attachments"} />
          </Grid>
          <Grid item xs={5} md={4}>
            <DetailsSubTitle title={"Address Proof"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.addressProof?.length > 0
                  ? userDetails?.addressProof?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
              loading="lazy"
            />
          </ConfirmDialog>
          {/* Image view Popup end*/}
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Bank Statement"} />
          </Grid>
          <Grid item xs={7} md={8} mt={2}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.bankStatements?.map((data) => {
                  return (
                    <img
                      src={data || fileImage}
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
                })}
              </Box>
            </DetailsSubTitleName>
          </Grid>
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Passport File"} />
          </Grid>
          <Grid item xs={7} md={8} mt={2}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.passportFile?.map((data) => {
                  return (
                    <img
                      src={data || fileImage}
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
                })}
              </Box>
            </DetailsSubTitleName>
          </Grid>
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Visa File"} />
          </Grid>
          <Grid item xs={7} md={8} mt={2}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.visaFile?.map((data) => {
                  return (
                    <img
                      src={data || fileImage}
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
                })}
              </Box>
            </DetailsSubTitleName>
          </Grid>

          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Resume"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.resume?.length > 0
                  ? userDetails?.resume?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Emirates Id"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.emiratesId?.length > 0
                  ? userDetails?.emiratesId?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Pan Card"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.pancard?.length > 0
                  ? userDetails?.pancard?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Aadhar Card"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.aadharCard?.length > 0
                  ? userDetails?.aadharCard?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Ssc Document"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.sscDuc?.length > 0
                  ? userDetails?.sscDuc?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Hsc Document"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.hscDuc?.length > 0
                  ? userDetails?.hscDuc?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
          <Grid item xs={5} md={4} mt={2}>
            <DetailsSubTitle title={"Degree Certificate"} />
          </Grid>
          <Grid item xs={7} md={8}>
            <DetailsSubTitleName>
              <Box sx={{ display: "flex", gap: 2 }}>
                {userDetails?.degreeCertificate?.length > 0
                  ? userDetails?.degreeCertificate?.map((data) => {
                      return (
                        <img
                          src={data || fileImage}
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
      </CustomBox>
      {/* Delete popop */}
      <ConfirmActionDialog
        open={openDelete}
        actionButtonLabel={"Delete"}
        title={"Are you sure you want to delete this user!"}
        handleConfirm={handleDelete}
        handleClose={handleDeleteToggle}
        loading={deleteLoading}
      ></ConfirmActionDialog>
    </Box>
  );
};
export default UserDetails;
