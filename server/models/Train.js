// const mongoose = require("mongoose");

// const trainSchema = new mongoose.Schema({
//   trainNumber: { type: String, unique: true },
//   trainName: String,
//   source: String,
//   destination: String,
//   departureTime: String,
//   arrivalTime: String,
//   duration: String,
//   sleeperPrice: Number,
//   acPrice: Number,
//   totalSleeperSeats: { type: Number, default: 300 },
//   totalACSeats: { type: Number, default: 150 }
// }, { timestamps: true });

// module.exports = mongoose.model("Train", trainSchema);



// models/Train.js
const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
  trainNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  trainName: {
    type: String,
    required: true,
    trim: true
  },
  source: {
    type: String,
    required: true,
    trim: true
  },
  destination: {
    type: String,
    required: true,
    trim: true
  },
  departureTime: {
    type: String,
    required: true   // e.g. "16:10"
  },
  arrivalTime: {
    type: String,
    required: true   // e.g. "10:45"
  },
  duration: {
    type: String,
    required: true   // e.g. "18h 35m"
  },

  // 🔥 Naya Field - Train kis din chalti hai
  runningDays: {
    type: [String],   // Array of days
    enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Daily"],
    required: true,
    default: ["Daily"]
  },

  sleeperPrice: {
    type: Number,
    required: true,
    min: 0
  },
  acPrice: {
    type: Number,
    required: true,
    min: 0
  },
  totalSleeperSeats: {
    type: Number,
    default: 300,
    min: 10
  },
  totalACSeats: {
    type: Number,
    default: 150,
    min: 10
  },
  status: {
    type: String,
    enum: ["Scheduled", "Running", "Delayed", "Cancelled"],
    default: "Scheduled"
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model("Train", trainSchema);