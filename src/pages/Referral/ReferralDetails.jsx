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
import Apis from "../../utils/apis";
import { API_AXIOS } from "../../http/interceptor";
import { toast } from "react-toastify";

const ReferralDetails = () => {
  const { id } = useParams();
  const [openImage, setOpenImage] = useState(false);
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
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

  const { values, handleSubmit } = useFormik({
    initialValues: {
      status: "Paid",
    },
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const { data } = await API_AXIOS.post(
          `${Apis.statusChangeReferralIds}?refferal_id=${id}`,
          { status: values.status }
        );
        toast.success(data?.message || "Referral status updated successfully");
        setOpenChangeStatus(false);
        refetch();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const statusValue = referralList?.data?.status || "";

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
              value={referralList?.data?.clientName || ""}
            />
            <LeaveItem
              lable={"Mobile Number"}
              value={referralList?.data?.mobile || ""}
            />
            <LeaveItem
              lable={"Email Address"}
              value={referralList?.data?.email || ""}
            />
            <LeaveItem
              lable={"Passport Number"}
              value={referralList?.data?.passportNumber || ""}
            />
            <LeaveItem
              lable={"EID"}
              value={referralList?.data?.eidNumber || ""}
            />
            <LeaveItem
              lable={"Nationality"}
              value={referralList?.data?.nationality || ""}
            />
            <LeaveItem
              lable={"Address"}
              value={referralList?.data?.address || ""}
            />
            <LeaveItem
              lable={"Unit Name"}
              value={referralList?.data?.unitName || ""}
            />
            <LeaveItem
              lable={"Project Name"}
              value={referralList?.data?.projectNumber || ""}
            />
            <LeaveItem
              lable={"Developer Name"}
              value={referralList?.data?.developerName || ""}
            />
            <LeaveItem
              lable={"Referral Amount"}
              value={referralList?.data?.referralAmount || ""}
            />
            <LeaveItem lable={"Status"} value={matchedLabel} />
          </Grid>
          <Grid container rowSpacing={2} columnSpacing={4} mt={3}>
            <Grid item xs={12} md={12}>
              <DetailsHeader heading={"Supported Documents"} />
            </Grid>
            <Grid item xs={4} md={4}>
              <DetailsSubTitle title={"Attachments"} />
            </Grid>
            <Grid item xs={8} md={8}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: "2" }}>
                <DetailsSubTitleName>
                  {referralList?.data?.passportDocument && (
                    <img
                      src={ImageReviewIcon}
                      alt="imagereview"
                      style={{
                        height: 30,
                        width: 30,
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        handleReviewOpen(referralList?.data?.passportDocument)
                      }
                    />
                  )}
                  {referralList?.data?.visaDocument && (
                    <img
                      src={ImageReviewIcon}
                      alt="imagereview"
                      style={{
                        height: 30,
                        width: 30,
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        handleReviewOpen(referralList?.data?.visaDocument)
                      }
                    />
                  )}
                  {referralList?.data?.eidDocument && (
                    <img
                      src={ImageReviewIcon}
                      alt="imagereview"
                      style={{
                        height: 30,
                        width: 30,
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        handleReviewOpen(referralList?.data?.eidDocument)
                      }
                    />
                  )}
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
        width={"300px"}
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
            mt: 4,
          }}
        >
          <CustomBottom
            style={{
              width: "100%",
            }}
            sx={{
              width: {
                xs: "100%",
                sm: "100%",
                md: "100%",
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
