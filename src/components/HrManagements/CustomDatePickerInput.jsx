import React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers";
import { Box } from "@mui/material";

const CustomDatePickerInput = ({
  style,
  InputProps,
  value,
  onChange,
  placeholder= "Date",
  ...props
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box>
        <DatePicker
        value={value}
        format="DD/MM/YYYY"
        onChange={onChange}
          sx={{
            "& .MuiOutlinedInput-root": {
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
                
              },
              height: "35px",
              
              boxShadow: "0.9375px 0.9375px 2.8125px 0px #00000026",
              backgroundColor: "#FCFAFA",
              "&:hover fieldset": {
                border: "0.1px solid #fff",
              },
              "&.Mui-focused fieldset": {
                border: "none",
              },
              ...style,
            },
          }}
          InputProps={{ ...InputProps, placeholder: placeholder }}
          defaultHighlight="From"
        
          {...props}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default CustomDatePickerInput;
