import {
  Dashboard,
  Group,
  Groups,
  Person,
  SupportAgent,
} from "@mui/icons-material";

export const navItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: <Dashboard />,
  },
  {
    title: "Leads",
    url: "/leads",
    icon: <Person />,
  },
  {
    title: "Meetings",
    url: "/meetings",
    icon: <Group />,
  },
  {
    title: "Bookings",
    url: "/bookings",
    icon: <Dashboard />,
  },
  {
    title: "Users",
    url: "/users",
    icon: <SupportAgent />,
  },
  {
    title: "Teams",
    url: "/users/teams",
    icon: <Groups />,
  },
];

export const userTypes = {
  sr_manager: "Sr Manager",
  manager: "Manager",
  team_lead: "Team Lead",
  agent: "Agent",
};

export const userTypeArr = [
  { value: "sr_manager", label: "Sr Manager" },
  { value: "manager", label: "Manager" },
  { value: "team_lead", label: "Team Lead" },
  { value: "agent", label: "Agent" },
];

export const status = [
  { value: "assign", label: "Assigned" },
  { value: "contacted", label: "Contacted" },
  { value: "no_response", label: "No Response" },
  { value: "active_cold", label: "Active Cold" },
  { value: "active_hot", label: "Active Hot" },
  { value: "meeting_scheduled", label: "Meeting Scheduled" },
  { value: "wrong_details", label: "Spam/Wrong contact details" },
  { value: "broker", label: "Broker" },
  { value: "not_interested_buy_later", label: "Not Interested May Buy Later" },
  { value: "not_able_to_connect", label: "Not Able to Connect" },
  { value: "followUp_required", label: "Follow Up Required" },
  { value: "disqualified", label: "Disqualified" },
  { value: "not_interested", label: "Not Interested" },
  { value: "deal_booked", label: "Deal Booked" },
  { value: "deal_cancelled", label: "Deal Cancelled" },
];
export const statusObj = {
  new: "New",
  assign: "Assigned",
  contacted: "Contacted",
  no_response: "No Response",
  active_cold: "Active Cold",
  active_hot: "Active Hot",
  meeting_scheduled: "Meeting Scheduled",
  wrong_details: "Spam/Wrong contact details",
  broker: "Broker",
  not_interested_buy_later: "Not Interested May Buy Later",
  not_able_to_connect: "Not Able to Connect",
  followUp_required: "Follow Up Required",
  disqualified: "Disqualified",
  not_interested: "Not Interested",
  deal_booked: "Deal Booked",
  deal_cancelled: "Deal Cancelled",
};

export const meetingStatus = {
  schedule: "Meeting Scheduled",
  conducted: "Meeting Conducted",
  reschedule: "Meeting Rescheduled",
};

export const meeting = [
  { value: "conducted", label: "Conducted" },
  { value: "schedule", label: "Schedule" },
  { value: "reschedule", label: "Reschedule" },
];

export const booking = [
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

export const selectCatagory = [
  { value: "lead", label: "Lead" },
  { value: "meeting", label: "Meeting" },
  { value: "booking", label: "Booking" },
];

export const leadType = [
  { value: "lead", label: "Lead" },
  { value: "calling_data", label: "Calling Data" },
];

export const leadTypeObj = { lead: "Lead", calling_data: "Calling Data" };

export const developers = [
  { value: "Kashif", label: "Kashif" },
  { value: "Rajat", label: "Rajat" },
];

export const paymentMode = [
  { value: "cash", label: "Cash" },
  { value: "cheque", label: "Cheque" },
  { value: "bank_tranfer", label: "Bank Transfer" },
];
export const paymentModeObj = {
  cash: "Cash",
  cheque: "Cheque",
  bank_tranfer: "Bank Transfer",
};

export const token = [
  { value: true, label: "Paid" },
  { value: false, label: "UnPaid" },
];

export const bookingEntryStatus = [
  { value: "reject_timeout", label: "Rejected Time Out" },
  { value: "awaiting_documents", label: "Awaiting Deposit Documents" },
  { value: "executed", label: "Executed" },
  { value: "awaiting_token_payment", label: "Awaiting token Payment" },
  { value: "buyer_confirmation", label: "Buyer Confirmation" },
  { value: "spa_signed", label: "SPA signed by both parties" },
  { value: "rejected", label: "Rejected" },
];

export const bookingEntryStatusObj = {
  reject_timeout: "Rejected Time Out",
  awaiting_documents: "Awaiting Deposit Documents",
  executed: "Executed",
  awaiting_token_payment: "Awaiting token Payment",
  buyer_confirmation: "Buyer Confirmation",
  spa_signed: "SPA signed by both parties",
  rejected: "Rejected",
};
