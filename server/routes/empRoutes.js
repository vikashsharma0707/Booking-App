const empController = require("../Controllers/empController");
const express =require("express");
const route = express.Router();

route.post("/empInsert",empController.empInsert);
route.get("/empDisplay",empController.empDisplay);
route.post("/empSearch",empController.empSearch);
route.post("/empDelete",empController.empDelete);
route.post("/empEdit",empController.empEdit)
route.post("/empUpdate",empController.empUpdate);
route.post("/empDetail",empController.empDetail);

module.exports = route;