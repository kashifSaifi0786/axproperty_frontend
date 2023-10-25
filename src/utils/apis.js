let baseUrl = "http://localhost:5000/api/";

const Apis = {
  baseUrl,
  login: baseUrl + "auth/login",
  users: baseUrl + "user",
  leads: baseUrl + "lead",
  meetings: baseUrl + "meeting",
};

export default Apis;
