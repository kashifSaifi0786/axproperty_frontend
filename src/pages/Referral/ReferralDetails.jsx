import { Box, Button, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { CustomBottom } from "../../components/HrManagements/CustomBottom";
import LeaveItem from "../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import ConfirmDialog from "../../components/HrManagements/ConfirmDialog";
import DetailsHeader from "../../components/HrManagements/DetailsHeader";
import DetailsSubTitle from "../../components/HrManagements/DetailsSubTitle";
import DetailsSubTitleName from "../../components/HrManagements/DetailsSubTitleName";
import fileImage from "../../../src/assets/fileImage.svg";
import { CommonHeader } from "../../components/HrManagements/CommonHeader";
import { useFormik } from "formik";
import { useGetReferralListDetailsByIdQuery } from "../../store/services/referralListDetails";
import { referralStatus, statusReferral } from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import ImageReviewIcon from "../../../src/ImageReviewIcon.svg";

const ReferralDetails = () => {
  const { id } = useParams();
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");
  const { data: referralList, refetch } =
    useGetReferralListDetailsByIdQuery(id);
  const [openChangeStatus, setOpenChangeStatus] = useState(false);
  useEffect(() => {
    if (id) {
      refetch();
    }
  }, [id, refetch]);

  const handleReviewClose = () => {
    setOpenImage(false);
    setUrl("");
  };

  const handleReviewOpen = (url) => {
    setUrl(url);
    setOpenImage(true);
  };

  const { handleSubmit, loading, resetForm } = useFormik({
    onSubmit: (values) => {
      console.log("Submitted Values:", values);
      setOpenChangeStatus(false);
      resetForm();
    },
  });

  const statusValue = referralList?.data?.[0]?.status || "";

  const matchedLabel =
    referralStatus.find((item) => item.value === statusValue)?.label || "";

  return (
    <>
      <Box>
        <Box
          sx={{
            fontWeight: 800,
            fontSize: { xs: "1.5rem", md: "1.8rem" },
          }}
          marginBottom={"1rem"}
        >
          Referrals
          <Breadcrumbs />
        </Box>
        <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Box
              sx={{
                fontWeight: 700,
                fontSize: { xs: "1rem", md: "1.7rem" },
              }}
              borderBottom={"1px solid #FFC857"}
            >
              Referral Details
            </Box>
            <CustomBottom
              style={{ width: "13%" }}
              onClick={() => setOpenChangeStatus(true)}
            >
              Payout
            </CustomBottom>
          </Box>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <LeaveItem
              lable={"Name"}
              value={referralList?.data?.[0]?.ClinetName || ""}
            />
            <LeaveItem
              lable={"Mobile Number"}
              value={referralList?.data?.[0]?.mobile || ""}
            />
            <LeaveItem
              lable={"Email Address"}
              value={referralList?.data?.[0]?.email || ""}
            />
            <LeaveItem
              lable={"Passport Number"}
              value={referralList?.data?.[0]?.Passport_number || ""}
            />
            <LeaveItem
              lable={"EID"}
              value={referralList?.data?.[0]?.Eid || ""}
            />
            <LeaveItem
              lable={"Nationality"}
              value={referralList?.data?.[0]?.Nationality || ""}
            />
            <LeaveItem
              lable={"Address"}
              value={referralList?.data?.[0]?.Address || ""}
            />
            <LeaveItem
              lable={"Unit Name"}
              value={referralList?.data?.[0]?.UnitName || ""}
            />
            <LeaveItem
              lable={"Project Name"}
              value={referralList?.data?.[0]?.ProjectNumber || ""}
            />
            <LeaveItem
              lable={"Developer Name"}
              value={referralList?.data?.[0]?.DeveloperName || ""}
            />
            <LeaveItem
              lable={"Referral Amount"}
              value={referralList?.data?.[0]?.RefferalAmount || ""}
            />
            <LeaveItem lable={"Status"} value={matchedLabel} />
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Supported Documents"} />
            </Grid>
            <Grid item xs={4} md={3}>
              <DetailsSubTitle title={"Attachments"} />
            </Grid>
            <Grid item xs={8} md={9}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: "2" }}>
                <DetailsSubTitleName>
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{
                      height: 30,
                      width: 30,
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      handleReviewOpen(referralList?.data?.[0]?.passport)
                    }
                  />
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{
                      height: 30,
                      width: 30,
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      handleReviewOpen(referralList?.data?.[0]?.visa)
                    }
                  />
                  <img
                    src={ImageReviewIcon}
                    alt="imagereview"
                    style={{
                      height: 30,
                      width: 30,
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      handleReviewOpen(referralList?.data?.[0]?.Eid_document)
                    }
                  />
                </DetailsSubTitleName>
              </Box>
            </Grid>
          </Grid>
          {/* Image view Popup start */}
          <BasicDialog
            open={openImage}
            title={"Image Preview"}
            handleClose={handleReviewClose}
          >
            <img src={url} alt="img" style={{ width: 500, height: 500 }} />

            <Link to={url} target="_blank">
              <Button
                color="custom"
                variant="contained"
                size="small"
                sx={{ display: "block", ml: "auto" }}
              >
                View
              </Button>
            </Link>
          </BasicDialog>
        </Box>
      </Box>
      <ConfirmDialog
        open={openChangeStatus}
        handleClose={() => setOpenChangeStatus(false)}
      >
        <CommonHeader title={"Payout"} style={{ marginBottom: "1.4rem" }}>
          <CustomBottom
            hoverColor={"#C10404"}
            style={{ backgroundColor: "#C10404", gap: 10 }}
            onClick={() => setOpenChangeStatus(false)}
          >
            Cancel
          </CustomBottom>
        </CommonHeader>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 4, // same as marginTop: "2rem"
          }}
        >
          <CustomBottom
            style={{
              width: "25%",
            }}
            sx={{
              width: {
                xs: "100%",
                sm: "100%",
                md: "25%",
              },
            }}
            loading={loading}
            onClick={handleSubmit}
          >
            Pay
          </CustomBottom>
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default ReferralDetails;
