let baseUrl = "http://localhost:5000/api/";

const Apis = {
  baseUrl,
  login: baseUrl + "auth/login",
  users: baseUrl + "users",
  leads: baseUrl + "leads",
  meetings: baseUrl + "meetings",
};

export default Apis;
