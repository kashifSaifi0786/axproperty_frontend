import { Box, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import dayjs from "dayjs";
import { useGetExpenseCatDetailsByIdQuery } from "../../store/services/expenseCatDetails";

const ExpenseCatDetails = () => {
  const { id } = useParams();
  const { data: expenseCat, refetch } = useGetExpenseCatDetailsByIdQuery(id);

  useEffect(() => {
    if (id) {
      refetch();
    }
  }, [id, refetch]);
  return (
    <Box>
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
              fontWeight: 900,
              fontSize: { xs: "1.5rem", md: "2.1rem" },
            }}
          >
            Expense
            <Breadcrumbs />
          </Box>
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Expense Category Details
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Category Name
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{expenseCat?.data?.CategoryName}</Box>
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Sub Categories
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :{" "}
            <Box>
              {expenseCat?.data?.subCategory
                .map((item) => item?.subCategoryName)
                .join(", ")}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ExpenseCatDetails;
