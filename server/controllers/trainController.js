// const Train = require("../models/Train");

// // ➕ Add Train
// exports.addTrain = async (req, res) => {
//   try {
//     const train = await Train.create(req.body);
//     res.json(train);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // 📥 Get All
// exports.getTrains = async (req, res) => {
//   const trains = await Train.find();
//   res.json(trains);
// };

// // 📄 Get One
// exports.getTrain = async (req, res) => {
//   const train = await Train.findById(req.params.id);
//   res.json(train);
// };

// // ✏️ Update
// exports.updateTrain = async (req, res) => {
//   const train = await Train.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );
//   res.json(train);
// };

// // ❌ Delete
// exports.deleteTrain = async (req, res) => {
//   await Train.findByIdAndDelete(req.params.id);
//   res.json({ message: "Deleted" });
// };


const Train = require("../models/Train");

// ➕ Add Train
// exports.addTrain = async (req, res) => {
//   try {
//     const train = await Train.create(req.body);
//     res.json(train);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };




exports.addTrain = async (req, res) => {
  try {
    const {
      trainNumber, trainName, source, destination,
      departureTime, arrivalTime, duration,
      runningDays = ["Daily"],
      sleeperPrice, acPrice,
      totalSleeperSeats = 300,
      totalACSeats = 150
    } = req.body;

    const trainExists = await Train.findOne({ trainNumber });
    if (trainExists) {
      return res.status(400).json({ message: "Train number already exists" });
    }

    const train = await Train.create({
      trainNumber,
      trainName,
      source,
      destination,
      departureTime,
      arrivalTime,
      duration,
      runningDays,
      sleeperPrice,
      acPrice,
      totalSleeperSeats,
      totalACSeats
    });

    res.status(201).json({ 
      message: "Train added successfully", 
      train 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while adding train" });
  }
};

// 📥 Get All
exports.getTrains = async (req, res) => {
  try {
    const trains = await Train.find();
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📄 Get One
exports.getTrain = async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);
    res.json(train);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✏️ Update
exports.updateTrain = async (req, res) => {
  try {
    const train = await Train.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(train);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete
exports.deleteTrain = async (req, res) => {
  try {
    await Train.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};