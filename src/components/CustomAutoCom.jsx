// import { Autocomplete, TextField } from "@mui/material";
// import React, { useState } from "react";

// const CustomAutoCom = ({
//   options,
//   label,
//   value = [],
//   optionLabel,
//   placeholder,
//   fullWidth,
//   onChange,
// }) => {
//   const [initialValue, setValue] = useState(value);

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//     onChange(newValue);
//   };

//   return (
//     <Autocomplete
//       multiple
//       id="tags-outlined"
//       options={options}
//       value={initialValue}
//       onChange={handleChange}
//       size="small"
//       fullWidth={fullWidth}
//       // getOptionLabel={(option) => option[optionLabel]}
//       filterSelectedOptions
//       renderOption={(props, option) => (
//         <li {...props} key={option._id}>
//           {console.log(option)}
//           {option.name}
//         </li>
//       )}
//       renderInput={(params) => (
//         <TextField {...params} label={label} placeholder={placeholder} />
//       )}
//     />
//   );
// };

// export default CustomAutoCom;

import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Box from "@mui/material/Box";
import { ClickAwayListener } from "@mui/material";

const CustomAutocomplete = ({
  options = [],
  title,
  onOptionSelect,
  onSearchChange,
  id,
  label,
  secondaryLabel = undefined,
  size = "small",
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedValue, setSelectedValue] = useState(null);
  const [show, setShow] = useState(false);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleOptionClick = (option) => {
    console.log(option);
    setSelectedValue(option);
    setSearchTerm(option.label);
    if (onOptionSelect) {
      onOptionSelect(option);
    }
  };

  // const filteredOptions = options.filter((option) =>
  //   option[label].toLowerCase().includes(searchTerm.toLowerCase())
  // );

  const handleClickAway = () => {
    setShow(false);
  };
  console.log(options);
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <ClickAwayListener onClickAway={handleClickAway}>
        <TextField
          label={title}
          // placeholder="title"
          value={searchTerm}
          onChange={handleSearchChange}
          onFocus={() => setShow(true)}
          size={size}
          fullWidth
        />
        {show && options.length > 0 && (
          <List
            sx={{
              border: "1px solid #ccc",
              zIndex: 1000,
              borderRadius: 2,
              marginTop: 1,
              maxHeight: 200,
              overflowY: "auto",
              width: "100%",
              position: "absolute",
              background: "#fff",
            }}
          >
            {show &&
              options.map((option) => (
                <ListItem
                  key={option._id}
                  onClick={() => console.log("select", option)}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    bgcolor: "red",
                  }}
                >
                  <Box onClick={() => console.log("hi")}>{option[label]}</Box>
                  {secondaryLabel && (
                    <Box sx={{ fontSize: "12px", color: "gray" }}>
                      {option[secondaryLabel]}
                    </Box>
                  )}
                </ListItem>
              ))}
          </List>
        )}
        {selectedValue && (
          <Box mt={2}>Selected User: {selectedValue.label} ()</Box>
        )}
      </ClickAwayListener>
    </Box>
  );
};

export default CustomAutocomplete;
