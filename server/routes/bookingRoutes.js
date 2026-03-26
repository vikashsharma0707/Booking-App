// // server/routes/bookingRoutes.js
// const express = require('express');
// const router = express.Router();
// const { createBooking, getMyTickets } = require('../controllers/bookingController');
// const { protect } = require('../middlewares/authMiddleware');

// router.post('/create', protect, createBooking);
// router.get('/my-tickets', protect, getMyTickets);

// module.exports = router;

// server/routes/bookingRoutes.js
const express = require('express');
const router = express.Router();
const { createBooking, getMyTickets, cancelTicket, getTicketByPNR } = require('../controllers/bookingController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/create', protect, createBooking);
router.get('/my-tickets', protect, getMyTickets);
router.post('/cancel', protect, cancelTicket);
router.get('/pnr/:pnr', getTicketByPNR);   // Public PNR search

module.exports = router;