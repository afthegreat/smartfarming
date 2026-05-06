const express = require("express");
const sensorRouter = express.Router();
const { getSensors, simulateSensors } = require("../controller/sensorcontroller");
const authMiddleware = require("../middlewares/authMiddleware");

sensorRouter.get("/", authMiddleware, getSensors);
sensorRouter.post("/simulate", authMiddleware, simulateSensors);

module.exports = sensorRouter;
