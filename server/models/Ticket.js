// server/models/Ticket.js
const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  train: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Train',
    required: true
  },
  pnr: {
    type: String,
    required: true,
    unique: true
  },
  journeyDate: {
    type: Date,
    required: true
  },
  travelClass: {
    type: String,
    enum: ['sleeper', 'ac'],
    required: true
  },
  passengers: [{
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    seatNumber: { type: String, required: true }
  }],
  totalFare: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['CONFIRMED', 'CANCELLED'],
    default: 'CONFIRMED'
  },

  cancellation: {
    status: { type: Boolean, default: false },
    cancelledAt: Date,
    refundAmount: Number,
    reason: String
  },
  paymentId: String
}, { timestamps: true });

module.exports = mongoose.model('Ticket', ticketSchema);