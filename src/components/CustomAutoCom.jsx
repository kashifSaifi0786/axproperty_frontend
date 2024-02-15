import { Autocomplete, TextField } from "@mui/material";
import React, { useState } from "react";

const CustomAutoCom = ({
  options,
  label,
  value = [],
  optionLabel,
  placeholder,
  fullWidth,
  onChange,
}) => {
  const [initialValue, setValue] = useState(value);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <Autocomplete
      multiple
      id="tags-outlined"
      options={options}
      value={initialValue}
      onChange={handleChange}
      size="small"
      fullWidth={fullWidth}
      // getOptionLabel={(option) => option[optionLabel]}
      filterSelectedOptions
      renderOption={(props, option) => (
        <li {...props} key={option._id}>
          {console.log(option)}
          {option.name}
        </li>
      )}
      renderInput={(params) => (
        <TextField {...params} label={label} placeholder={placeholder} />
      )}
    />
  );
};

export default CustomAutoCom;
