// import React from "react";
// import { Box, Typography, TextField, CircularProgress } from "@mui/material";
// import Autocomplete from "@mui/material/Autocomplete";

// export default function DropDown({
//   placeholder,
//   containerStyle,
//   width,
//   label,
//   options,
//   isLoading,
//   onInputChange,
//   onMenuScrollToBottom,
//   onChange,
//   value,
//   getOptionValue,
//   getOptionLabel,
//   isMulti = false,
//   error,
//   isDisabled = false,
//   props,
//   noOfLines = 0.5,
// }) {
//   return (
//     <Box width={width || "100%"} style={containerStyle}>
//       {label && (
//         <Typography marginBottom={2} fontWeight="500" fontSize={16}>
//           {label}
//         </Typography>
//       )}
//       <Autocomplete
//         multiple={isMulti}
//         options={options}
//         getOptionLabel={(option) => getOptionLabel(option)}
//         getOptionSelected={(option, value) =>
//           getOptionValue(option) === getOptionValue(value)
//         }
//         value={value}
//         onInputChange={(event, newInputValue) => onInputChange(newInputValue)}
//         onChange={(event, newValue) => onChange(newValue)}
//         disableClearable={!isMulti}
//         disabled={isDisabled}
//         loading={isLoading}
//         // isOptionEqualToValue={(option, value) => {
//         //   return options.some((option) => option._id === value);
//         //   console.log("options", option);
//         //   console.log("value", value);
//         // }}
//         ListboxProps={{
//           style: {
//             maxHeight: "300px",
//             overflow: "auto",
//           },
//           onScroll: (event) => {
//             const listboxNode = event.currentTarget;
//             if (
//               listboxNode.scrollHeight - listboxNode.scrollTop ===
//               listboxNode.clientHeight
//             ) {
//               onMenuScrollToBottom && onMenuScrollToBottom();
//             }
//           },
//         }}
//         renderInput={(params) => (
//           <TextField
//             {...params}
//             // placeholder={placeholder || label || "Search and select..."}
//             // placeholder={
//             //   !value || (isMulti && value.length === 0)
//             //     ? placeholder || label || "Search and select..."
//             //     : ""
//             // }
//             placeholder={
//               isMulti
//                 ? value?.length === 0
//                   ? placeholder || label || "Search and select..."
//                   : ""
//                 : placeholder || undefined // Use the passed placeholder or undefined
//             }
//             variant="outlined"
//             InputProps={{
//               ...params.InputProps,
//               endAdornment: (
//                 <>
//                   {isLoading ? (
//                     <CircularProgress color="inherit" size={20} />
//                   ) : null}
//                   {params.InputProps.endAdornment}
//                 </>
//               ),
//             }}
//             inputProps={{
//               ...params.inputProps,
//               style: { maxHeight: `${noOfLines * 20}px`, overflow: "hidden" },
//             }}
//             error={!!error}
//             helperText={error}
//           />
//         )}
//         {...props}
//       />
//     </Box>
//   );
// }

import React from "react";
import { Box, Typography, TextField, CircularProgress } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";

export default function DropDown({
  placeholder,
  containerStyle,
  width,
  label,
  options,
  isLoading,
  onInputChange,
  onMenuScrollToBottom,
  onChange,
  value,
  getOptionValue,
  getOptionLabel,
  isMulti = false,
  error,
  isDisabled = false,
  props,
  noOfLines = 0.5,
}) {
  // Ensure that value is never undefined, if it is, use an empty array or null for multi or single select respectively
  const actualValue = isMulti ? value || [] : value || null;

  return (
    <Box width={width || "100%"} style={containerStyle}>
      {label && (
        <Typography marginBottom={2} fontWeight="500" fontSize={16}>
          {label}
        </Typography>
      )}
      <Autocomplete
        multiple={isMulti} // Allow multiple selections if `isMulti` is true
        options={options} // The list of options
        getOptionLabel={(option) => getOptionLabel(option)} // Get the label of each option
        value={actualValue} // Ensure value is not undefined
        onInputChange={(event, newInputValue) => onInputChange(newInputValue)} // Handle input change
        onChange={(event, newValue) => onChange(newValue)} // Handle option change
        disableClearable={!isMulti} // Disable clear if it's single selection
        disabled={isDisabled} // Disable the dropdown if needed
        loading={isLoading} // Show a loading spinner while options are loading
        ListboxProps={{
          style: {
            maxHeight: "300px", // Limit the dropdown list height
            overflow: "auto", // Allow scrolling if there are too many options
          },
          onScroll: (event) => {
            const listboxNode = event.currentTarget;
            if (
              listboxNode.scrollHeight - listboxNode.scrollTop ===
              listboxNode.clientHeight
            ) {
              onMenuScrollToBottom && onMenuScrollToBottom();
            }
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={
              isMulti
                ? actualValue?.length === 0
                  ? placeholder || label || "Search and select..."
                  : ""
                : placeholder || "Select..." // Display placeholder when value is undefined or empty
            }
            variant="outlined"
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {isLoading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
            inputProps={{
              ...params.inputProps,
              style: { maxHeight: `${noOfLines * 20}px`, overflow: "hidden" },
            }}
            error={!!error} // Show an error state if needed
            helperText={error} // Display the error message if there's an error
          />
        )}
        {...props}
      />
    </Box>
  );
}
