import axios from "axios";
import Apis from "../utils/apis";

const requestInterceptor = (config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.token = `Bearer ${token}`;
  }

  return config;
};

const API_AXIOS = axios.create({
  baseURL: Apis.baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

API_AXIOS.interceptors.request.use(requestInterceptor);

export { API_AXIOS };
