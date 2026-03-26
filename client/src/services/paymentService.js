// client/src/services/paymentService.js
import axios from "axios";

const API = "https://railway-booking-app-8p2b.onrender.com/api/payment";

const getConfig = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});

export const createOrder = (data) => 
  axios.post(`${API}/create-order`, data, getConfig());

export const verifyPayment = (data) => 
  axios.post(`${API}/verify`, data, getConfig());

