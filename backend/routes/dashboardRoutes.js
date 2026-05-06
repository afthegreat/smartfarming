const express = require("express");
const dashboardRouter = express.Router();
const { getDashboard } = require("../controller/dashboardcontroller");
const authMiddleware = require("../middlewares/authMiddleware");

dashboardRouter.get("/", authMiddleware, getDashboard);

module.exports = dashboardRouter;
