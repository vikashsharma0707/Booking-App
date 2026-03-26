// client/src/services/bookingService.js
import axios from "axios";

const API = "https://railway-booking-app-8p2b.onrender.com/api/booking";

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const createBooking = (data) => 
  axios.post(`${API}/create`, data, getConfig());



export const getMyTickets = () => 
  axios.get(`${API}/my-tickets`, getConfig());

// Add these two functions
export const cancelTicket = (data) => 
  axios.post(`${API}/cancel`, data, getConfig());

export const getTicketByPNR = (pnr) => 
  axios.get(`${API}/pnr/${pnr}`);