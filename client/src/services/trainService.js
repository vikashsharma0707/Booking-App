// // src/services/trainService.js
// import axios from "axios";

// const API = "http://localhost:5000/api/trains";

// const getConfig = () => ({
//   headers: {
//     Authorization: `Bearer ${localStorage.getItem("token")}`,
//   },
// });

// // Add Train (Admin)
// export const addTrain = (data) => axios.post(API, data, getConfig());

// // Get All Trains
// export const getTrains = () => axios.get(API);

// // Delete Train (Admin)
// export const deleteTrain = (id) => axios.delete(`${API}/${id}`, getConfig());



// src/services/trainService.js
import axios from "axios";

const API = "https://railway-booking-app-8p2b.onrender.com/api/trains";

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// ====================== ALL TRAIN FUNCTIONS ======================

// Add New Train (Admin only)
export const addTrain = (data) => 
  axios.post(API, data, getConfig());

// Get All Trains (Public + Admin)
export const getTrains = () => 
  axios.get(API);

// Get Single Train by ID
export const getTrainById = (id) => 
  axios.get(`${API}/${id}`);

// Update Train (Admin only)
export const updateTrain = (id, data) => 
  axios.put(`${API}/${id}`, data, getConfig());

// Delete Train (Admin only)
export const deleteTrain = (id) => 
  axios.delete(`${API}/${id}`, getConfig());



// Optional: Search with source and destination
export const searchTrains = (source, destination) => 
  axios.get(`${API}?source=${source}&destination=${destination}`);

export default {
  addTrain,
  getTrains,
  getTrainById,
  updateTrain,
  deleteTrain,
  searchTrains
};