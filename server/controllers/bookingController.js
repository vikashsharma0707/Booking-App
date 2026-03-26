// server/controllers/bookingController.js
const Ticket = require('../models/Ticket');
const Train = require('../models/Train');
const generatePNR = require('../utils/generatePNR');
const allocateSeats = require('../utils/seatAllocator');

const createBooking = async (req, res) => {
  try {
    const { trainId, selectedClass, passengers, totalFare } = req.body;

    // Extra safety check
    if (!req.user) {
      return res.status(401).json({ message: "Please login first" });
    }

    const train = await Train.findById(trainId);
    if (!train) {
      return res.status(404).json({ message: "Train not found" });
    }

    const pnr = generatePNR();
    const seats = allocateSeats(passengers.length, selectedClass);

    const passengersWithSeats = passengers.map((p, index) => ({
      ...p,
      seatNumber: seats[index]
    }));

    const ticket = await Ticket.create({
      user: req.user._id,           // ← Yeh line ab sahi se kaam karegi
      train: trainId,
      pnr,
      journeyDate: new Date(),
      travelClass: selectedClass,
      passengers: passengersWithSeats,
      totalFare,
      status: 'CONFIRMED'
    });

    res.status(201).json({
      success: true,
      message: "Ticket booked successfully!",
      ticket,
      pnr
    });

  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({ 
      message: "Booking failed", 
      error: error.message 
    });
  }
};

// const getMyTickets = async (req, res) => {
//   try {
//     const tickets = await Ticket.find({ user: req.user._id })
//       .populate('train', 'trainName trainNumber source destination');
    
//     res.json(tickets);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch tickets" });
//   }
// };


const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user._id })
      .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration')
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch tickets" });
  }
};



// server/controllers/bookingController.js

// Cancel Ticket
const cancelTicket = async (req, res) => {
  try {
    const { ticketId, reason } = req.body;

    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to cancel this ticket" });
    }

    if (ticket.status === 'CANCELLED') {
      return res.status(400).json({ message: "Ticket already cancelled" });
    }

    // Simple Refund Logic (24 hours rule)
    const hoursSinceBooking = (Date.now() - new Date(ticket.createdAt)) / (1000 * 60 * 60);
    const refundAmount = hoursSinceBooking <= 24 ? ticket.totalFare : ticket.totalFare * 0.8; // 20% deduction after 24 hrs

    ticket.status = 'CANCELLED';
    ticket.cancellation = {
      status: true,
      cancelledAt: new Date(),
      refundAmount: Math.round(refundAmount),
      reason: reason || "User requested"
    };

    await ticket.save();

    res.json({
      success: true,
      message: `Ticket cancelled successfully. Refund of ₹${Math.round(refundAmount)} will be processed.`,
      ticket
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to cancel ticket" });
  }
};

// Get Ticket by PNR (Public + Logged in)
// Get Ticket by PNR
const getTicketByPNR = async (req, res) => {
  try {
    const { pnr } = req.params;

    const ticket = await Ticket.findOne({ pnr: pnr.trim() })
      .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

    if (!ticket) {
      return res.status(404).json({ message: "Invalid PNR or ticket not found" });
    }

    res.json(ticket);
  } catch (error) {
    console.error("PNR Search Error:", error);
    res.status(500).json({ message: "Failed to fetch ticket by PNR" });
  }
};

module.exports = { createBooking, getMyTickets, cancelTicket, getTicketByPNR };

