import * as Yup from "yup";

export const LeadSchema = Yup.object().shape({
  name: Yup.string().min(3).required("Name is Required"),
  mobile: Yup.number().min(5).required("Mobile is Required"),
  code: Yup.string().required("Code is Required"),
  clientName: Yup.string().min(3).required("Client Name is Required"),
  clientEmail: Yup.string()
    .email("Invalid email")
    .required("Client Email is Required"),
  whatsapp: Yup.string().min(5).required("Whatsapp is Required"),
  srManager: Yup.string().required("Sr Manager is Required"),
});

export const MeetingSchema = Yup.object().shape({
  lead: Yup.string().required("Lead is required"),
  productPitch: Yup.string().required("Product Pitch is required"),
  clientAddress: Yup.string().required("Client Address is required"),
  clientCity: Yup.string().required("Client City is required"),
  clientCountry: Yup.string().required("Client Country is required"),
  status: Yup.string().required("Status is required"),
  scheduleDate: Yup.date(),
  locationMeeting: Yup.string().required("Meeting Location is required"),
  remarks: Yup.string(),
  agents: Yup.array(),
});

export const UserSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid Email").required("Email is required"),
  role: Yup.string().required("Role is required"),
});
