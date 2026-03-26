import axios from "axios";

const API = "https://railway-booking-app-1.onrender.com/api/auth";

export const signup = (data) => axios.post(`${API}/signup`, data);
export const login = (data) => axios.post(`${API}/login`, data);