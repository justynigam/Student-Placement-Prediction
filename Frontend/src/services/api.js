import axios from "axios";

const API = axios.create({
    baseURL: "http://Backend:5000"
});

export default API;