import { Box, Button } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import LeadDrop from "../Lead/LeadDrop";

const ExpenseHeader = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" } }}>
          Expenses
          <Breadcrumbs />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Link to={"/expense/expense-list"}>
            <Button
              variant="contained"
              color="custom"
              sx={{
                "@media(max-width: 600px)": {
                  fontSize: "13px",
                  padding: "5px 20px",
                },
              }}
            >
              Expense List
            </Button>
          </Link>
          <Link to={"/expense/expanse-category"}>
            <Button
              variant="contained"
              color="custom"
              sx={{
                "@media(max-width: 600px)": {
                  fontSize: "13px",
                  padding: "5px 20px",
                },
              }}
            >
              Expense Categories
            </Button>
          </Link>
        </Box>
      </Box>
    </>
  );
};

export default ExpenseHeader;
