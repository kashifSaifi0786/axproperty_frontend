import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { BackBox } from "../../../components/HrManagements/BackBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import DetailsHeader from "../../../components/HrManagements/DetailsHeader";
import { Grid } from "@mui/material";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../../components/HrManagements/DetailsSubTitleName";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { useNavigate } from "react-router-dom";
import fileImage from "../../../assets/fileImage.svg";
import { useParams } from "react-router-dom";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { userTypes } from "../../../utils/menuItems";
import { toast } from "react-toastify";
import ConfirmDialog from "../../../components/HrManagements/ConfirmDialog";

 const UserDetails = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");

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

  const handleReviewClose = () => {
    setOpenImage(false);
    setUrl("");
  };

  const handleReviewOpen = (url) => {
    setUrl(url);
    setOpenImage(true);
  };

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        <BackBox onClick={handleGoBack} />
        <CustomBox style={{ p:3, "@media(max-width: 600px)":{
          p:2
        }}}>
          <CommonHeader title={"User Details"} style={{"@media(max-width: 600px)":{
            fontSize: "11px"
          }}}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <CustomBottom
                style={{
                  padding: "0px 15px",
                  
                }}
                loading={loading}
                onClick={() => handleApprovedAccept(id)}
              >
                Accept
              </CustomBottom>
              <CustomBottom
                onClick={handleSendtoUpdate}
                hoverColor={{ background: "none", color: "#FFC857" }}
                style={{
                  border: "1.5px solid #FFC857",
                  boxShadow: "none",
                  padding: "0px 15px",
                  background: "none",
                  color: "#FFC857",
                  
                }}
              >
                Send For Update
              </CustomBottom>
            </Box>
          </CommonHeader>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Personal Details"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Name"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={`${userDetails?.name || "NA"}  ${
                  userDetails?.lastName || ""
                }`}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Role"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userTypes[userDetails?.role] || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Mobile Number"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.mobile || "NA"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Email Address"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.email} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"D.O.B"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.dateOfBirth || "NA"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Date of Joining"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.dateOfJoining || "NA"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Salary"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.salary || "NA"} />
            </Grid>
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Address Details"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Current Address"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.address?.flat || "NA"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Permanent Address"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.address?.permanent || "NA"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"City"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName name={userDetails?.address?.city || "NA"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Country"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.address?.country || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Post Code"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.address?.postCode || "NA"}
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Bank Details"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Bank Name"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.bankName || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Name on Bank A/C"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.nameOnBank || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Sort Code"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.sortCode || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Account Number"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.accountNumber || "NA"}
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Emergency Contact"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Name"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.Emergency || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Mobile Number"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.mobile || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Relation"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.relation || "NA"}
              />
            </Grid>
            
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"ID Proof"} />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Passport Number"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.passportNumber || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Issue Date"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.issueDate || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Expiry Date"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.expiryDate || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Visa Type"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.visaType || "NA"}
              />
            </Grid>
            <Grid item xs={6} md={4}>
              <DetailsSubTitle title={"Visa Expiry Date"} />
            </Grid>
            <Grid item xs={6} md={8}>
              <DetailsSubTitleName
                name={userDetails?.bankDetails?.visaExpiryDate || "NA"}
              />
            </Grid>
            
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Attachments"} />
            </Grid>
            <Grid item xs={4} md={4}>
              <DetailsSubTitle title={"Address Proof"} />
            </Grid>
            <Grid item xs={8} md={8}>
              <DetailsSubTitleName>
                <Box sx={{ display: "flex", gap: 2 }}>
                  {userDetails?.addressProof?.length > 0
                    ? userDetails?.addressProof?.map((data) => {
                        return (
                          <img
                            src={data || fileImage}
                            alt=""
                            style={{ width: 35, height: 35 }}
                            onClick={() => handleReviewOpen(data)}
                          ></img>
                        );
                      })
                    : "NA"}
                </Box>
              </DetailsSubTitleName>
            </Grid>
            {/* Image view Popup start */}
            <ConfirmDialog open={openImage} handleClose={handleReviewClose}>
              <img src={url} alt="img" style={{ width: 300, height: 300 }} />
            </ConfirmDialog>
            {/* Image view Popup end*/}
            <Grid item xs={4} md={4} mt={2}>
              <DetailsSubTitle title={"Bank Statement"} />
            </Grid>
            <Grid item xs={8} md={8} mt={2}>
              <DetailsSubTitleName>
                <Box sx={{ display: "flex", gap: 2 }}>
                  {userDetails?.bankStatements?.map((data) => {
                    console.log("data", data);
                    return (
                      <img
                        src={data || fileImage}
                        alt=""
                        style={{ width: 35, height: 35 }}
                      ></img>
                    );
                  })}
                </Box>
              </DetailsSubTitleName>
            </Grid>
          </Grid>
        </CustomBox>
      </Box>
    </>
  );
};
export default UserDetails
