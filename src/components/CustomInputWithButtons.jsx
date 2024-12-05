// import { TextField, IconButton, Box } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { useState, useEffect } from "react";

// const CustomInputWithButtons = ({
//   placeholder,
//   title,
//   value = [], // Default value as empty array
//   onChange,
//   name,
//   id,
// }) => {
//   // Initialize inputFields as an array of strings, not objects, to prevent split errors
//   const [inputFields, setInputFields] = useState(() => {
//     if (value && value.length) {
//       return value.map((val, index) => ({ id: `input-${index}`, value: val }));
//     } else {
//       return [{ id: `input-0`, value: "" }];
//     }
//   });

//   // Handle input changes for each field
//   const handleInputChange = (fieldId, event) => {
//     const updatedValue = event.target.value;

//     // Only update the field value as a string
//     const newInputFields = inputFields.map((field) => {
//       if (field.id === fieldId) {
//         return { ...field, value: updatedValue };
//       }
//       return field;
//     });

//     setInputFields(newInputFields);

//     // Trigger parent onChange with updated array of values
//     const updatedValues = newInputFields.map((field) => field.value);
//     onChange({ target: { name, value: updatedValues } });
//   };

//   // Handle adding a new input field
//   const handleAddField = () => {
//     setInputFields([...inputFields, { id: `input-${Date.now()}`, value: "" }]);
//   };

//   // Handle deleting an input field
//   const handleDeleteField = (fieldId) => {
//     const updatedInputFields = inputFields.filter(
//       (field) => field.id !== fieldId
//     );
//     setInputFields(updatedInputFields);

//     // Trigger parent onChange with updated array of values
//     const updatedValues = updatedInputFields.map((field) => field.value);
//     onChange({ target: { name, value: updatedValues } });
//   };

//   return (
//     <Box>
//       {inputFields.map((field, index) => (
//         <Box display="flex" alignItems="center" gap={1} key={field.id} mb={2}>
//           <TextField
//             label={title}
//             placeholder={placeholder}
//             variant="outlined"
//             value={field.value}
//             onChange={(event) => handleInputChange(field.id, event)} // Corrected event handler
//             sx={{ width: 500 }}
//           />

//           {/* Show Delete button only if there is more than one field AND not the last field */}
//           {inputFields.length > 1 && index !== inputFields.length - 1 && (
//             <IconButton
//               color="secondary"
//               onClick={() => handleDeleteField(field.id)} // Delete specific field
//               aria-label="delete"
//               sx={{
//                 border: "1px solid black",
//                 borderRadius: "50%",
//                 ml: "50px",
//               }}
//             >
//               <DeleteIcon style={{ color: "black" }} />
//             </IconButton>
//           )}

//           {/* Show Add button only for the last input field */}
//           {index === inputFields.length - 1 && (
//             <IconButton
//               color="primary"
//               onClick={handleAddField}
//               aria-label="add"
//               sx={{
//                 border: "1px solid black", // Black border
//                 borderRadius: "50%", // Circular border
//                 ml: inputFields.length > 1 ? "50px" : "50px", // Conditional margin-left
//               }}
//             >
//               <AddIcon style={{ color: "black" }} />
//             </IconButton>
//           )}
//         </Box>
//       ))}
//     </Box>
//   );
// };

// export default CustomInputWithButtons;

///////////////////////////////////////////////////////////////////
import { TextField, IconButton, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState, useEffect } from "react";

const CustomInputWithButtons = ({
  placeholder,
  title,
  value = [], // Default value as empty array
  onChange,
  name,
}) => {
  // Initialize inputFields using the `value` prop passed from the parent component
  const [inputFields, setInputFields] = useState(() => {
    if (value && value.length) {
      return value.map((val, index) => ({ id: `input-${index}`, value: val }));
    } else {
      return [{ id: `input-0`, value: "" }];
    }
  });

  // Sync the inputFields when the value prop changes (e.g., when the API data is received)
  useEffect(() => {
    if (value && value.length) {
      setInputFields(
        value.map((val, index) => ({ id: `input-${index}`, value: val }))
      );
    }
  }, [value]);

  // Handle input changes for each field
  const handleInputChange = (fieldId, event) => {
    const updatedValue = event.target.value;

    // Update the value of the specific field
    const newInputFields = inputFields.map((field) => {
      if (field.id === fieldId) {
        return { ...field, value: updatedValue };
      }
      return field;
    });

    setInputFields(newInputFields);

    // Trigger parent onChange with updated array of values
    const updatedValues = newInputFields.map((field) => field.value);
    onChange({ target: { name, value: updatedValues } });
  };

  // Handle adding a new input field
  const handleAddField = () => {
    // Prevent adding a new field if the last field is empty (fixes the issue of adding fields when typing)
    if (inputFields[inputFields.length - 1].value !== "") {
      setInputFields([
        ...inputFields,
        { id: `input-${Date.now()}`, value: "" },
      ]);
    }
  };

  // Handle deleting an input field
  const handleDeleteField = (fieldId) => {
    const updatedInputFields = inputFields.filter(
      (field) => field.id !== fieldId
    );
    setInputFields(updatedInputFields);

    // Trigger parent onChange with updated array of values
    const updatedValues = updatedInputFields.map((field) => field.value);
    onChange({ target: { name, value: updatedValues } });
  };

  return (
    <Box>
      {inputFields.map((field, index) => (
        <Box display="flex" alignItems="center" gap={1} key={field.id} mb={2}>
          <TextField
            label={title}
            placeholder={placeholder}
            variant="outlined"
            value={field.value}
            onChange={(event) => handleInputChange(field.id, event)}
            sx={{ width: 500 }}
          />

          {/* Show Delete button only if there is more than one field AND not the last field */}
          {inputFields.length > 1 && index !== inputFields.length - 1 && (
            <IconButton
              color="secondary"
              onClick={() => handleDeleteField(field.id)} // Delete specific field
              aria-label="delete"
              sx={{
                border: "1px solid black",
                borderRadius: "50%",
                ml: "50px",
              }}
            >
              <DeleteIcon style={{ color: "black" }} />
            </IconButton>
          )}

          {/* Show Add button only for the last input field */}
          {index === inputFields.length - 1 && (
            <IconButton
              color="primary"
              onClick={handleAddField}
              aria-label="add"
              sx={{
                border: "1px solid black", // Black border
                borderRadius: "50%", // Circular border
                ml: inputFields.length > 1 ? "50px" : "50px", // Conditional margin-left
              }}
            >
              <AddIcon style={{ color: "black" }} />
            </IconButton>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default CustomInputWithButtons;
