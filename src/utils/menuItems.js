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
    title: "Projects",
    url: "/project",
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

export const isAdminSrmanager = ["sup_admin", "sub_admin", "sr_manager"];
export const isAdmin = ["sup_admin", "sub_admin"];

export const LeaveType = [
  { value: "fullDay", label: "Full Day" },
  { value: "halfDay", label: "Half Day" },
];

export const LeavePayType = [
  { value: "paid", label: "Paid" },
  { value: "unpaid", label: "Un Paid" },
];

export const leaveTypeVals = { fullDay: "Full Day", halfDay: "Half Day" };

export const LeaveTypeObj = { paid: "Paid", unpaid: "Un Paid" };

export const userTypes = {
  sup_admin: "Super Admin",
  sub_admin: "Sub Admin",
  sr_manager: "Sr Manager",
  manager: "Manager",
  assistant_manager: "Assistant Manager",
  team_lead: "Team Lead",
  agent: "Agent",
};
export const referralType = [
  { value: "clientLoyality", label: "Client Loyality" },
  { value: "bookingRefferal", label: "Broker Referral" },
];

export const userTypeArr = [
  { value: "sr_manager", label: "Sr Manager" },
  { value: "manager", label: "Manager" },
  { value: "assistant_manager", label: "Assistant Manager" },
  { value: "team_lead", label: "Team Lead" },
  { value: "agent", label: "Agent" },
];

export const status = [
  { value: "assign", label: "Assigned" },
  { value: "claimed", label: "Claimed" },
  { value: "lost", label: "Lost" },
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
  { value: "nr_event", label: "NR Event" },
];
export const statusObj = {
  new: "New",
  assign: "Assigned",
  claimed: "Claimed",
  lost: "Lost",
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
  nr_event: "NR Event",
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
  // { value: "Kashif", label: "Kashif" },
  // { value: "Rajat", label: "Rajat" },
  { value: "AKSHARA_DEVELOPERS", label: "AKSHARA DEVELOPERS" },
  { value: "AL_ANSARI", label: "AL ANSARI" },
  { value: "AL_HABTOOR", label: "AL HABTOOR" },
  { value: "AL_SHIRAWI", label: "AL SHIRAWI" },
  { value: "ALEF_AL_MAMSHA", label: "ALEF -AL MAMSHA" },
  { value: "ARABIAN_GULF", label: "ARABIAN GULF" },
  { value: "AYS_DEVELOPERS", label: "AYS DEVELOPERS" },
  { value: "AZIZI", label: "AZIZI" },
  { value: "BINGHATTI", label: "BINGHATTI" },
  { value: "BLOOM", label: "BLOOM" },
  { value: "DAMAC", label: "DAMAC" },
  { value: "DANUBE", label: "DANUBE" },
  { value: "DEYAAR", label: "DEYAAR" },
  { value: "DI", label: "DI" },
  { value: "DUBAI_HOLDING", label: "DUBAI HOLDING" },
  { value: "DUBAI_SOUTH", label: "DUBAI SOUTH" },
  { value: "DURAR", label: "DURAR" },
  { value: "ELITE", label: "ELITE" },
  { value: "EMAAR", label: "EMAAR" },
  { value: "EQUITI", label: "EQUITI" },
  { value: "EXPO_CITY", label: "EXPO CITY" },
  { value: "IGO", label: "IGO (INVEST GROUP OVERSEAS)" },
  { value: "MARCUS", label: "MARCUS" },
  { value: "MUDONS", label: "MUDONS" },
  { value: "MYKA", label: "MYKA" },
  { value: "MYRA", label: "MYRA" },
  { value: "NABNI", label: "NABNI" },
  { value: "NAKHEEL", label: "NAKHEEL" },
  { value: "NSHAMA", label: "NSHAMA" },
  { value: "OCTA", label: "OCTA" },
  { value: "OMNIYAT", label: "OMNIYAT" },
  { value: "ORO_24", label: "ORO 24" },
  { value: "PURE_GOLD", label: "PURE GOLD" },
  { value: "REPORTAGE", label: "REPORTAGE" },
  { value: "SDS_TOWER", label: "SDS TOWER" },
  { value: "SHARJAH", label: "SHARJAH" },
  { value: "SLS", label: "SLS" },
  { value: "SOBHA", label: "SOBHA" },
  { value: "TIGER", label: "TIGER" },
  { value: "TIGER_PROPERTY", label: "TIGER PROPERTY" },
  { value: "WASL", label: "WASL" },
  { value: "SELECT_GROUP", label: "SELECT GROUP" },
  { value: "BNH", label: "BNH" },
  { value: "MAG", label: "MAG" },
  { value: "PROFILE", label: "PROFILE" },
  { value: "EMIRATES_PROPERTIES", label: "EMIRATES PROPERTIES" },
  { value: "Symbolic", label: "Symbolic" },
  { value: "Sustainable_City", label: "Sustainable City" },
];

export const paymentMode = [
  { value: "cash", label: "Cash" },
  { value: "cheque", label: "Cheque" },
  { value: "bank_tranfer", label: "Bank Transfer" },
  { value: "online_transfer", label: "Online Transfer" },
];
export const paymentModeObj = {
  cash: "Cash",
  cheque: "Cheque",
  bank_tranfer: "Bank Transfer",
  online_transfer: "Online Transfer",
};

export const paymentStatus = [
  { value: "pending", label: "Pending" },
  { value: "received", label: "Received" },
  { value: "not_received", label: "Not Received" },
];

export const paymentStatusObj = {
  pending: "Pending",
  received: "Received",
  not_received: "Not Received",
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
  { value: "deal_cancelled", label: "Deal Cancelled" },
  { value: "eoi_picked", label: "EOI Picked" },
  { value: "eoi_canceled", label: "EOI Cancelled" },
  { value: "partial_dp_complete", label: "Partial DP Complete" },
  {
    value: "204complete_spa_pending",
    label: "20% + 4% Complete SPA Pending",
  },
];

export const bookingCategory = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
];

/*
20% + 4% Complete SPA Pending
*/

export const bookingEntryStatusObj = {
  reject_timeout: "Rejected Time Out",
  awaiting_documents: "Awaiting Deposit Documents",
  executed: "Executed",
  awaiting_token_payment: "Awaiting token Payment",
  buyer_confirmation: "Buyer Confirmation",
  spa_signed: "SPA signed by both parties",
  rejected: "Rejected",
  deal_cancelled: "Deal Cancelled",
  eoi_picked: "EOI Picked",
  eoi_canceled: "EOI Cancelled",
  partial_dp_complete: "Partial DP Completeted",
  "204complete_spa_pending": "20% + 4% Complete SPA Pending",
};

export const HrmsStatusObj = {
  new: "New",
  approved: "Approved",
  rejected: "Rejected",
  pending: "Pending",
  forwarded: "Forwarded",
  present: "Present",
  absent: "Absent",
  leave: "Leave",
  halfDay: "Half Day",
  cancel: "Cancel",
};

export const HrmsStatusInterviewObj = {
  scheduled: "Schedule",
  reschedule: "Reschedule",
  selected: "Selected",
  rejected: "Rejected",
  notComing: "Not Coming",
  postInterview: "Post Interview",
};

export const statusReferral = {
  Paid: "Paid",
  unPaid: "UnPaid",
};
export const referralColor = {
  Paid: "#4ABC04",
  unPaid: "#FF0000",
};
export const referralStatus = [
  { value: "Paid", label: "Paid" },
  { value: "unPaid", label: "UnPaid" },
];
export const interviewStatus = [
  { value: "scheduled", label: "Schedule" },
  { value: "reschedule", label: "Reschedule" },
  { value: "selected", label: "Selected" },
  { value: "rejected", label: "Rejected" },
  { value: "notComing", label: "Not Coming" },
  { value: "postInterview", label: "Post Interview" },
];
export const interviewChangeStatus = [
  { value: "selected", label: "Selected" },
  { value: "rejected", label: "Rejected" },
  { value: "notComing", label: "Not Coming" },
];
export const interviewStatusColor = {
  selected: "#4ABC04",
  scheduled: "#0095FF",
  reschedule: "#D89E27",
  rejected: "#FF0000",
  notComing: "#FF7A00",
  postInterview: "#FFE500",
};

export const statusColor = {
  present: "#4ABC04",
  new: "#FFE500",
  absent: "#FF0000",
  leave: "#0095FF",
  approved: "#4ABC04",
  pending: "#0095FF",
  rejected: "#FF0000",
  forwarded: "#000080",
  halfDay: "#FFE500",
  cancel: "#C10404",
};

export const punchType = {
  office: "In-office",
  remote: "Remote",
  leave: "Leave",
};

export const visaType = {
  visit: "Visit",
  employment: "Employment",
  sponsor: "Sponsor",
};

export const relationType = {
  mother: "Mother",
  father: "Father",
  sister: "Sister",
  brother: "Brother",
  cousin: "Cousin",
  spouse: "Spouse",
  other: "Other",
};
export const relationOption = [
  { value: "father", label: "Father" },
  { value: "mother", label: "Mother" },
  { value: "brother", label: "Brother" },
  { value: "sister", label: "Sister" },
  { value: "cousin", label: "Cousin" },
  { value: "spouse", label: "Spouse" },
  { value: "other", label: "Other" },
];

export const activeStatus = [
  { value: "onboard", label: "On Board" },
  { value: "resign", label: "Resigned" },
  { value: "terminated", label: "Terminated" },
];

export const qualification = [
  { value: "postgraduation", label: "Post Graduation" },
  { value: "bachelor", label: "Bachelor of Technology" },
  { value: "12th", label: "Secondary School" },
];

export const referredBy = [
  { value: "employee", label: "Employee" },
  { value: "external", label: "External" },
];

export const designation = [
  { label: "Portfolio Manager", value: "portfolio_manager" },
  { label: "Sr. Portfolio Manager", value: "sr_portfolio_manager" },
  { label: "Area Manager", value: "area_manager" },
  { label: "Sr. Area Manager", value: "sr_area_manager" },
  { label: "Regional Manager", value: "regional_manager" },
  { label: "Sr. Regional Manager", value: "sr_regional_manager" },
  { label: "Vice President Sales", value: "vice_president_sales" },
  { label: "Director", value: "director" },
  { label: "CEO", value: "ceo" },
  { label: "IT Manager", value: "it_manager" },
  { label: "IT Executive", value: "it_executive" },
  { label: "Marketing Manager", value: "marketing_manager" },
  { label: "Marketing Executive", value: "marketing_executive" },
  { label: "Accountant", value: "accountant" },
  { label: "Finance Executive", value: "finance_executive" },
  { label: "Finance Manager", value: "finance_manager" },
  { label: "HR Manager", value: "hr_manager" },
  { label: "Recruiter", value: "recruiter" },
  { label: "Administrator", value: "administrator" },
  { label: "Receptionist", value: "receptionist" },
  { label: "Content Creator", value: "content_creator" },
];

export const activeStatusObj = {
  onboard: "On Board",
  resign: "Resigned",
  terminated: "Terminated",
};

export const AttResolveObj = {
  true: "Resolved",
  false: "Not Resolved",
};

export const countryCodes = [
  { code: "1", country: "USA/Canada" },
  { code: "7", country: "Russia/Kazakhstan" },
  { code: "20", country: "Egypt" },
  { code: "27", country: "South Africa" },
  { code: "30", country: "Greece" },
  { code: "31", country: "Netherlands" },
  { code: "32", country: "Belgium" },
  { code: "33", country: "France" },
  { code: "34", country: "Spain" },
  { code: "36", country: "Hungary" },
  { code: "39", country: "Italy" },
  { code: "40", country: "Romania" },
  { code: "41", country: "Switzerland" },
  { code: "43", country: "Austria" },
  { code: "44", country: "United Kingdom" },
  { code: "45", country: "Denmark" },
  { code: "46", country: "Sweden" },
  { code: "47", country: "Norway" },
  { code: "48", country: "Poland" },
  { code: "49", country: "Germany" },
  { code: "51", country: "Peru" },
  { code: "52", country: "Mexico" },
  { code: "53", country: "Cuba" },
  { code: "54", country: "Argentina" },
  { code: "55", country: "Brazil" },
  { code: "56", country: "Chile" },
  { code: "57", country: "Colombia" },
  { code: "58", country: "Venezuela" },
  { code: "60", country: "Malaysia" },
  { code: "61", country: "Australia" },
  { code: "62", country: "Indonesia" },
  { code: "63", country: "Philippines" },
  { code: "64", country: "New Zealand" },
  { code: "65", country: "Singapore" },
  { code: "66", country: "Thailand" },
  { code: "81", country: "Japan" },
  { code: "82", country: "South Korea" },
  { code: "84", country: "Vietnam" },
  { code: "86", country: "China" },
  { code: "90", country: "Turkey" },
  { code: "91", country: "India" },
  { code: "92", country: "Pakistan" },
  { code: "93", country: "Afghanistan" },
  { code: "94", country: "Sri Lanka" },
  { code: "95", country: "Myanmar" },
  { code: "98", country: "Iran" },
  { code: "211", country: "South Sudan" },
  { code: "212", country: "Morocco" },
  { code: "213", country: "Algeria" },
  { code: "216", country: "Tunisia" },
  { code: "218", country: "Libya" },
  { code: "220", country: "Gambia" },
  { code: "221", country: "Senegal" },
  { code: "222", country: "Mauritania" },
  { code: "223", country: "Mali" },
  { code: "224", country: "Guinea" },
  { code: "225", country: "Ivory Coast" },
  { code: "226", country: "Burkina Faso" },
  { code: "227", country: "Niger" },
  { code: "228", country: "Togo" },
  { code: "229", country: "Benin" },
  { code: "230", country: "Mauritius" },
  { code: "231", country: "Liberia" },
  { code: "232", country: "Sierra Leone" },
  { code: "233", country: "Ghana" },
  { code: "234", country: "Nigeria" },
  { code: "235", country: "Chad" },
  { code: "236", country: "Central African Republic" },
  { code: "237", country: "Cameroon" },
  { code: "238", country: "Cape Verde" },
  { code: "239", country: "Sao Tome and Principe" },
  { code: "240", country: "Equatorial Guinea" },
  { code: "241", country: "Gabon" },
  { code: "242", country: "Congo" },
  { code: "243", country: "Democratic Republic of the Congo" },
  { code: "244", country: "Angola" },
  { code: "245", country: "Guinea-Bissau" },
  { code: "246", country: "British Indian Ocean Territory" },
  { code: "248", country: "Seychelles" },
  { code: "249", country: "Sudan" },
  { code: "250", country: "Rwanda" },
  { code: "251", country: "Ethiopia" },
  { code: "252", country: "Somalia" },
  { code: "253", country: "Djibouti" },
  { code: "254", country: "Kenya" },
  { code: "255", country: "Tanzania" },
  { code: "256", country: "Uganda" },
  { code: "257", country: "Burundi" },
  { code: "258", country: "Mozambique" },
  { code: "260", country: "Zambia" },
  { code: "261", country: "Madagascar" },
  { code: "262", country: "Reunion/Mayotte" },
  { code: "263", country: "Zimbabwe" },
  { code: "264", country: "Namibia" },
  { code: "265", country: "Malawi" },
  { code: "266", country: "Lesotho" },
  { code: "267", country: "Botswana" },
  { code: "268", country: "Eswatini" },
  { code: "269", country: "Comoros" },
  { code: "290", country: "Saint Helena" },
  { code: "291", country: "Eritrea" },
  { code: "297", country: "Aruba" },
  { code: "298", country: "Faroe Islands" },
  { code: "299", country: "Greenland" },
  { code: "350", country: "Gibraltar" },
  { code: "351", country: "Portugal" },
  { code: "352", country: "Luxembourg" },
  { code: "353", country: "Ireland" },
  { code: "354", country: "Iceland" },
  { code: "355", country: "Albania" },
  { code: "356", country: "Malta" },
  { code: "357", country: "Cyprus" },
  { code: "358", country: "Finland" },
  { code: "359", country: "Bulgaria" },
  { code: "370", country: "Lithuania" },
  { code: "371", country: "Latvia" },
  { code: "372", country: "Estonia" },
  { code: "373", country: "Moldova" },
  { code: "374", country: "Armenia" },
  { code: "375", country: "Belarus" },
  { code: "376", country: "Andorra" },
  { code: "377", country: "Monaco" },
  { code: "378", country: "San Marino" },
  { code: "380", country: "Ukraine" },
  { code: "381", country: "Serbia" },
  { code: "382", country: "Montenegro" },
  { code: "383", country: "Kosovo" },
  { code: "385", country: "Croatia" },
  { code: "386", country: "Slovenia" },
  { code: "387", country: "Bosnia and Herzegovina" },
  { code: "389", country: "North Macedonia" },
  { code: "420", country: "Czech Republic" },
  { code: "421", country: "Slovakia" },
  { code: "423", country: "Liechtenstein" },
  { code: "973", country: "Bahrain" },
  { code: "965", country: "Kuwait" },
  { code: "968", country: "Oman" },
  { code: "974", country: "Qatar" },
  { code: "966", country: "Saudi Arabia" },
  { code: "971", country: "United Arab Emirates" },
  // Add more as needed for additional countries.
];

//project source
export const source = [
  { value: "tiktok", label: "Tik Tok" },
  { value: "facebook", label: "Facebook" },
  { value: "whatsapp", label: "Whats App" },
  { value: "snapchat", label: "Snapchat" },
  { value: "google_ads", label: "Google Ads" },
  { value: "bayut", label: "Bayut" },
  { value: "dubizzle", label: "Dubizzle" },
];

export const sourceObj = {
  tiktok: "Tik Tok",
  facebook: "Facebook",
  whatsapp: "Whats App",
  snapchat: "Snapchat",
  google_ads: "Google Ads",
  bayut: "Bayut",
  dubizzle: "Dubizzle",
};

export const confirmedBusiness = [
  { label: "Sum of Value of Property", value: "total" },
  { label: "Sum of Gross Revenue", value: "commission" },
  { label: "Sum of Client Loyalty", value: "clientLoyalty" },
  { label: "Sum of Broker", value: "brokerReferral" },
  { label: "Sum of Net Revenue", value: "netCommission" },
];

export const businessStatus = [
  { value: "confirm_business", label: "Confirm Business" },
  { value: "eoi", label: "EOI" },
  { value: "canceled", label: "Cancelled" },
  { value: "eoi_canceled", label: "EOI Cancelled" },
];

export const shiftType = [
  { value: "normal", label: "Normal" },
  { value: "custom", label: "Custom" },
];

export const shiftObj = {
  normal: "Normal",
  custom: "Custom",
};

export const buisnessObj = {
  confirm_business: "Confirm Business",
  eoi: "EOI",
  canceled: "Cancelled",
  eoi_canceled: "EOI Cancelled",
};

export const offDaysObj = {
  every: "Every",
  custom: "Custom",
};
