const express = require("express");
const router = express.Router();

const {
  addTrain,
  getTrains,
  getTrain,
  updateTrain,
  deleteTrain
} = require("../controllers/trainController");

const { protect } = require("../middlewares/authMiddleware");
const { admin } = require("../middlewares/adminMiddleware");

// Public
router.get("/", getTrains);
router.get("/:id", getTrain);


// Admin
router.post("/", protect, admin, addTrain);
router.put("/:id", protect, admin, updateTrain);
router.delete("/:id", protect, admin, deleteTrain);

module.exports = router;