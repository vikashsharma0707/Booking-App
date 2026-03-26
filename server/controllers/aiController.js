// // // // // // // server/controllers/aiController.js
// // // // // // const openRouterService = require('../services/openRouterService');

// // // // // // const chatWithAI = async (req, res) => {
// // // // // //   try {
// // // // // //     const { message, history } = req.body;

// // // // // //     if (!message) {
// // // // // //       return res.status(400).json({ message: "Message is required" });
// // // // // //     }

// // // // // //     const aiResponse = await openRouterService(message, history || []);

// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       reply: aiResponse
// // // // // //     });

// // // // // //   } catch (error) {
// // // // // //     res.status(500).json({
// // // // // //       success: false,
// // // // // //       message: error.message || "Something went wrong with AI"
// // // // // //     });
// // // // // //   }
// // // // // // };

// // // // // // module.exports = { chatWithAI };

// // // // // // server/controllers/aiController.js
// // // // // const openRouterService = require('../services/openRouterService');
// // // // // const Ticket = require('../models/Ticket');

// // // // // const chatWithAI = async (req, res) => {
// // // // //   try {
// // // // //     const { message, history } = req.body;

// // // // //     // PNR Detection Logic
// // // // //     const pnrRegex = /\b\d{10}\b/;   // 10 digit PNR
// // // // //     const pnrMatch = message.match(pnrRegex);

// // // // //     let aiResponse = "";

// // // // //     if (pnrMatch) {
// // // // //       const pnr = pnrMatch[0];

// // // // //       // Database se real ticket fetch karo
// // // // //       const ticket = await Ticket.findOne({ pnr })
// // // // //         .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

// // // // //       if (ticket) {
// // // // //         aiResponse = `PNR: ${ticket.pnr}\nStatus: ${ticket.status}\nTrain: ${ticket.train?.trainName}\nRoute: ${ticket.train?.source} → ${ticket.train?.destination}\nClass: ${ticket.travelClass.toUpperCase()}\nTotal Fare: ₹${ticket.totalFare}\n\nPassengers:\n`;

// // // // //         ticket.passengers.forEach((p, i) => {
// // // // //           aiResponse += `${i+1}. ${p.name} | Age: ${p.age} | ${p.gender} | Seat: ${p.seatNumber}\n`;
// // // // //         });
// // // // //       } else {
// // // // //         aiResponse = `Sorry, PNR ${pnr} se koi ticket nahi mila. Kya aapne sahi PNR daala hai?`;
// // // // //       }
// // // // //     } 
// // // // //     else {
// // // // //       // Normal AI response (no PNR found)
// // // // //       aiResponse = await openRouterService(message, history || []);
// // // // //     }

// // // // //     res.json({
// // // // //       success: true,
// // // // //       reply: aiResponse
// // // // //     });

// // // // //   } catch (error) {
// // // // //     console.error("AI Controller Error:", error);
// // // // //     res.status(500).json({ 
// // // // //       success: false, 
// // // // //       message: "Something went wrong" 
// // // // //     });
// // // // //   }
// // // // // };

// // // // // module.exports = { chatWithAI };



// // // // // server/controllers/aiController.js
// // // // const openRouterService = require('../services/openRouterService');
// // // // const Ticket = require('../models/Ticket');

// // // // const chatWithAI = async (req, res) => {
// // // //   try {
// // // //     const { message, history } = req.body;

// // // //     // PNR Detection
// // // //     const pnrRegex = /\b\d{10}\b/;   // 10 digit PNR
// // // //     const pnrMatch = message.match(pnrRegex);

// // // //     if (pnrMatch) {
// // // //       const pnr = pnrMatch[0].trim();

// // // //       // Database se real ticket fetch karo
// // // //       const ticket = await Ticket.findOne({ pnr })
// // // //         .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

// // // //       if (ticket) {
// // // //         let reply = `✅ PNR: ${ticket.pnr}\n`;
// // // //         reply += `Status: ${ticket.status}\n`;
// // // //         reply += `Train: ${ticket.train?.trainName || 'N/A'}\n`;
// // // //         reply += `Route: ${ticket.train?.source} → ${ticket.train?.destination}\n`;
// // // //         reply += `Class: ${ticket.travelClass.toUpperCase()}\n`;
// // // //         reply += `Total Fare: ₹${ticket.totalFare}\n\n`;
// // // //         reply += `Passengers (${ticket.passengers.length}):\n`;

// // // //         ticket.passengers.forEach((p, i) => {
// // // //           reply += `${i+1}. ${p.name} | Age: ${p.age} | ${p.gender} | Seat: ${p.seatNumber}\n`;
// // // //         });

// // // //         return res.json({ success: true, reply });
// // // //       } else {
// // // //         return res.json({ 
// // // //           success: true, 
// // // //           reply: `Sorry, PNR ${pnr} se koi ticket nahi mila. Kya aapne sahi PNR daala hai?` 
// // // //         });
// // // //       }
// // // //     }

// // // //     // Agar PNR nahi mila toh normal AI response
// // // //     const aiReply = await openRouterService(message, history || []);

// // // //     res.json({
// // // //       success: true,
// // // //       reply: aiReply
// // // //     });

// // // //   } catch (error) {
// // // //     console.error("AI Controller Error:", error);
// // // //     res.status(500).json({ 
// // // //       success: false, 
// // // //       reply: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
// // // //     });
// // // //   }
// // // // };

// // // // module.exports = { chatWithAI };


// // // // server/controllers/aiController.js
// // // const openRouterService = require('../services/openRouterService');
// // // const Ticket = require('../models/Ticket');

// // // const chatWithAI = async (req, res) => {
// // //   try {
// // //     const { message, history } = req.body;

// // //     // PNR Detection
// // //     const pnrRegex = /\b\d{10}\b/;
// // //     const pnrMatch = message.match(pnrRegex);

// // //     if (pnrMatch) {
// // //       const pnr = pnrMatch[0].trim();

// // //       const ticket = await Ticket.findOne({ pnr })
// // //         .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

// // //       if (ticket) {
// // //         let reply = `🧾 **Ticket Summary**\n\n`;
// // //         reply += `**PNR:** ${ticket.pnr}\n`;
// // //         reply += `**Status:** ${ticket.status}\n`;
// // //         reply += `**Train:** ${ticket.train?.trainName} (${ticket.train?.trainNumber})\n`;
// // //         reply += `**Route:** ${ticket.train?.source} → ${ticket.train?.destination}\n`;
// // //         reply += `**Date:** ${new Date(ticket.journeyDate).toLocaleDateString('en-IN')}\n`;
// // //         reply += `**Class:** ${ticket.travelClass.toUpperCase()}\n`;
// // //         reply += `**Total Fare:** ₹${ticket.totalFare}\n\n`;

// // //         reply += `**Passengers (${ticket.passengers.length}):**\n`;
// // //         ticket.passengers.forEach((p, i) => {
// // //           reply += `${i+1}. ${p.name} | Age: ${p.age} | ${p.gender} | Seat: **${p.seatNumber}**\n`;
// // //         });

// // //         return res.json({ success: true, reply });
// // //       } else {
// // //         return res.json({ 
// // //           success: true, 
// // //           reply: `Sorry, PNR **${pnr}** se koi ticket nahi mila. Kya aapne sahi PNR daala hai?` 
// // //         });
// // //       }
// // //     }

// // //     // Normal AI Chat (no PNR found)
// // //     const aiReply = await openRouterService(message, history || []);

// // //     res.json({
// // //       success: true,
// // //       reply: aiReply
// // //     });

// // //   } catch (error) {
// // //     console.error("AI Controller Error:", error);
// // //     res.status(500).json({ 
// // //       success: false, 
// // //       reply: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
// // //     });
// // //   }
// // // };

// // // module.exports = { chatWithAI };







// // // server/controllers/aiController.js
// // const openRouterService = require('../services/openRouterService');
// // const Ticket = require('../models/Ticket');

// // const chatWithAI = async (req, res) => {
// //   try {
// //     const { message, history } = req.body;

// //     // PNR Detection
// //     const pnrRegex = /\b\d{10}\b/;
// //     const pnrMatch = message.match(pnrRegex);

// //     if (pnrMatch) {
// //       const pnr = pnrMatch[0].trim();

// //       const ticket = await Ticket.findOne({ pnr })
// //         .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

// //       if (ticket) {
// //         let reply = `🧾 **Smart Ticket Summary**\n\n`;
// //         reply += `**PNR:** ${ticket.pnr}\n`;
// //         reply += `**Status:** ${ticket.status}\n`;
// //         reply += `**Train:** ${ticket.train?.trainName} (${ticket.train?.trainNumber})\n`;
// //         reply += `**Route:** ${ticket.train?.source} → ${ticket.train?.destination}\n`;
// //         reply += `**Class:** ${ticket.travelClass.toUpperCase()}\n`;
// //         reply += `**Total Fare:** ₹${ticket.totalFare}\n`;
// //         reply += `**Date:** ${new Date(ticket.journeyDate).toLocaleDateString('en-IN')}\n\n`;

// //         reply += `**Passengers (${ticket.passengers.length}):**\n`;
// //         ticket.passengers.forEach((p, i) => {
// //           reply += `${i+1}. ${p.name} | Age: ${p.age} | ${p.gender} | Seat: **${p.seatNumber}**\n`;
// //         });

// //         return res.json({ success: true, reply });
// //       } else {
// //         return res.json({ 
// //           success: true, 
// //           reply: `Sorry, PNR **${pnr}** database mein nahi mila.` 
// //         });
// //       }
// //     }

// //     // Normal AI Chat (with better intelligence)
// //     const aiReply = await openRouterService(message, history || []);

// //     res.json({
// //       success: true,
// //       reply: aiReply
// //     });

// //   } catch (error) {
// //     console.error("AI Controller Error:", error);
// //     res.status(500).json({ 
// //       success: false, 
// //       reply: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
// //     });
// //   }
// // };

// // module.exports = { chatWithAI };



// // server/controllers/aiController.js
// const openRouterService = require('../services/openRouterService');
// const Ticket = require('../models/Ticket');
// const Train = require('../models/Train');

// const chatWithAI = async (req, res) => {
//   try {
//     const { message, history } = req.body;

//     // ================== PNR DETECTION ==================
//     const pnrRegex = /\b\d{10}\b/;
//     const pnrMatch = message.match(pnrRegex);

//     if (pnrMatch) {
//       const pnr = pnrMatch[0].trim();

//       const ticket = await Ticket.findOne({ pnr })
//         .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

//       if (ticket) {
//         let reply = `🧾 **Smart Ticket Summary**\n\n`;
//         reply += `**PNR:** ${ticket.pnr}\n`;
//         reply += `**Status:** ${ticket.status}\n`;
//         reply += `**Train:** ${ticket.train?.trainName} (${ticket.train?.trainNumber})\n`;
//         reply += `**Route:** ${ticket.train?.source} → ${ticket.train?.destination}\n`;
//         reply += `**Class:** ${ticket.travelClass.toUpperCase()}\n`;
//         reply += `**Total Fare:** ₹${ticket.totalFare}\n`;
//         reply += `**Date:** ${new Date(ticket.journeyDate).toLocaleDateString('en-IN')}\n\n`;

//         reply += `**Passengers (${ticket.passengers.length}):**\n`;
//         ticket.passengers.forEach((p, i) => {
//           reply += `${i+1}. ${p.name} | Age: ${p.age} | ${p.gender} | Seat: **${p.seatNumber}**\n`;
//         });

//         return res.json({ success: true, reply });
//       } else {
//         return res.json({ success: true, reply: `PNR **${pnr}** database mein nahi mila.` });
//       }
//     }

//     // ================== TRAIN RECOMMENDATION ==================
//     const trainQueryRegex = /sasti|sasta|fastest|best|accha|train|gaadi/i;
//     if (trainQueryRegex.test(message)) {
//       // Database se sab trains fetch karo
//       const allTrains = await Train.find({});

//       let reply = `🔍 **Smart Train Recommendation**\n\n`;
//       reply += `Aapke database mein mojood trains:\n\n`;

//       allTrains.forEach((train, index) => {
//         reply += `${index + 1}. **${train.trainName}** (${train.trainNumber})\n`;
//         reply += `   Route: ${train.source} → ${train.destination}\n`;
//         reply += `   Time: ${train.departureTime} - ${train.arrivalTime}\n`;
//         reply += `   Sleeper: ₹${train.sleeperPrice} | AC: ₹${train.acPrice}\n`;
//         reply += `   Running Days: ${train.runningDays ? train.runningDays.join(", ") : "Daily"}\n\n`;
//       });

//       reply += `Aapko kis class mein ticket chahiye? (Sleeper / AC)`;

//       return res.json({ success: true, reply });
//     }

//     // Normal AI Chat (fallback)
//     const aiReply = await openRouterService(message, history || []);

//     res.json({
//       success: true,
//       reply: aiReply
//     });

//   } catch (error) {
//     console.error("AI Controller Error:", error);
//     res.status(500).json({ 
//       success: false, 
//       reply: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
//     });
//   }
// };

// module.exports = { chatWithAI };




// server/controllers/aiController.js
const openRouterService = require('../services/openRouterService');
const Ticket = require('../models/Ticket');
const Train = require('../models/Train');

const chatWithAI = async (req, res) => {
  try {
    const { message, history } = req.body;

    // ================== 1. PNR DETECTION ==================
    const pnrRegex = /\b\d{10}\b/;
    const pnrMatch = message.match(pnrRegex);

    if (pnrMatch) {
      const pnr = pnrMatch[0].trim();

      const ticket = await Ticket.findOne({ pnr })
        .populate('train', 'trainName trainNumber source destination departureTime arrivalTime duration');

      if (ticket) {
        let reply = `🧾 **Smart Ticket Summary**\n\n`;
        reply += `**PNR:** ${ticket.pnr}\n`;
        reply += `**Status:** ${ticket.status}\n`;
        reply += `**Train:** ${ticket.train?.trainName} (${ticket.train?.trainNumber})\n`;
        reply += `**Route:** ${ticket.train?.source} → ${ticket.train?.destination}\n`;
        reply += `**Class:** ${ticket.travelClass.toUpperCase()}\n`;
        reply += `**Total Fare:** ₹${ticket.totalFare}\n`;
        reply += `**Date:** ${new Date(ticket.journeyDate).toLocaleDateString('en-IN')}\n\n`;

        reply += `**Passengers (${ticket.passengers.length}):**\n`;
        ticket.passengers.forEach((p, i) => {
          reply += `${i+1}. ${p.name} | Age: ${p.age} | ${p.gender} | Seat: **${p.seatNumber}**\n`;
        });

        return res.json({ success: true, reply });
      } else {
        return res.json({ 
          success: true, 
          reply: `PNR **${pnr}** database mein nahi mila.` 
        });
      }
    }

    // ================== 2. TRAIN RECOMMENDATION ==================
    const trainQueryRegex = /sasti|sasta|fastest|best|accha|train|gaadi/i;
    if (trainQueryRegex.test(message)) {
      const allTrains = await Train.find({});

      let reply = `🔍 **Smart Train Recommendation**\n\n`;
      reply += `Aapke database mein mojood trains:\n\n`;

      allTrains.forEach((train, index) => {
        reply += `${index + 1}. **${train.trainName}** (${train.trainNumber})\n`;
        reply += `   Route: ${train.source} → ${train.destination}\n`;
        reply += `   Time: ${train.departureTime} - ${train.arrivalTime}\n`;
        reply += `   Sleeper: ₹${train.sleeperPrice} | AC: ₹${train.acPrice}\n`;
        reply += `   Running Days: ${train.runningDays ? train.runningDays.join(", ") : "Daily"}\n\n`;
      });

      reply += `Aapko kis class mein ticket chahiye? (Sleeper / AC)`;

      return res.json({ success: true, reply });
    }

    // ================== 3. CROWD PREDICTION ==================
    const crowdKeywords = /rush|bheed|crowd|busy|empty|weekend|monday|tuesday|friday|saturday|sunday/i;
    if (crowdKeywords.test(message)) {
      const today = new Date().toLocaleString('en-US', { weekday: 'long' });

      let reply = `📊 **Crowd Prediction**\n\n`;
      reply += `Aaj **${today}** hai.\n\n`;

      if (['Friday', 'Saturday', 'Sunday'].includes(today)) {
        reply += `Weekend hai toh rush zyada hoga. Seats jaldi bhar sakti hain. Jaldi booking kar lo!`;
      } else if (['Monday', 'Tuesday'].includes(today)) {
        reply += `Monday aur Tuesday ko usually kam bheed hoti hai. Seat milne ke chances acchhe hain.`;
      } else {
        reply += `Aaj normal din hai. Booking mein koi zyada problem nahi honi chahiye.`;
      }

      reply += `\n\n**Tip:** Weekend aur festival days mein 2-3 din pehle book kar lena behtar hota hai.`;

      return res.json({ success: true, reply });
    }

    // ================== 4. Normal AI Chat (Fallback) ==================
    const aiReply = await openRouterService(message, history || []);

    res.json({
      success: true,
      reply: aiReply
    });

  } catch (error) {
    console.error("AI Controller Error:", error);
    res.status(500).json({ 
      success: false, 
      reply: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
    });
  }
};

module.exports = { chatWithAI };