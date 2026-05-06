const express = require("express");
const irrigationRouter = express.Router();
const { toggleIrrigation } = require("../controller/irrigationcontroller");
const authMiddleware = require("../middlewares/authMiddleware");

irrigationRouter.post("/toggle", authMiddleware, toggleIrrigation);

module.exports = irrigationRouter;
