import axios from "axios";

const api = axios.create({
    baseURL: "https://localhost:5193/api/ITSRPAPI"
});

export default api;