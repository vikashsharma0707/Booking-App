// server/controllers/paymentController.js
const Razorpay = require('razorpay');
const Ticket = require('../models/Ticket');
const Train = require('../models/Train');

let razorpay;

const initializeRazorpay = () => {
  if (!razorpay) {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      console.error("❌ Razorpay keys missing in .env file");
      throw new Error("Razorpay configuration missing");
    }
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpay;
};

// Create Order
const createOrder = async (req, res) => {
  try {
    const razorpayInstance = initializeRazorpay();

    const { amount, bookingData } = req.body;

    const options = {
      amount: amount * 100,        // Convert to paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);

    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      bookingData
    });

  } catch (error) {
    console.error("Create Order Error:", error.message);
    res.status(500).json({ 
      message: "Failed to create Razorpay order",
      error: error.message 
    });
  }
};

// Verify Payment
const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, bookingData } = req.body;

    const { trainId, selectedClass, passengers, totalFare } = bookingData;

    const train = await Train.findById(trainId);
    if (!train) {
      return res.status(404).json({ message: "Train not found" });
    }

    const pnr = "8" + Math.floor(100000000 + Math.random() * 900000000);
    const seats = passengers.map((_, i) => 
      selectedClass === 'sleeper' ? `S${10 + i}` : `A${10 + i}`
    );

    const passengersWithSeats = passengers.map((p, i) => ({
      ...p,
      seatNumber: seats[i]
    }));

    const ticket = await Ticket.create({
      user: req.user._id,
      train: trainId,
      pnr,
      journeyDate: new Date(),
      travelClass: selectedClass,
      passengers: passengersWithSeats,
      totalFare,
      status: 'CONFIRMED',
      paymentId: razorpay_payment_id
    });

    res.json({
      success: true,
      message: "Payment Successful & Ticket Confirmed!",
      pnr: ticket.pnr,
      ticket
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Payment verification failed" });
  }
};

module.exports = { createOrder, verifyPayment };