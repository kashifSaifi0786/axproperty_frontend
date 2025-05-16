import React from "react";
import BasicSelect from "../BasicSelect";

const BookingDrop = ({ value, setValue }) => {
  const handleChange = (e) => {
    setValue(e.target.value);
    localStorage.setItem("bookingType", e.target.value);
  };
  return (
    <BasicSelect
      name="businessStatus"
      label={"Buisness Status"}
      value={value}
      handleChange={handleChange}
      size="small"
      items={[
        { value: "", label: "All" },
        { value: "confirm_business", label: "Confirm Business" },
        { value: "eoi", label: "EOI" },
        { value: "canceled", label: "Cancelled" },
        { value: "eoi_canceled", label: "EOI Cancelled" },
      ]}
    />
  );
};

export default BookingDrop;
