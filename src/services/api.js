import axios from "axios";

const API = axios.create({
  baseURL: "https://employee-management-t410.onrender.com/api"
});

export default API;
