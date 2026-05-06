const express = require("express");
const notificationRouter = express.Router();
const { getNotifications, readNotification } = require("../controller/notificationcontroller");
const authMiddleware = require("../middlewares/authMiddleware");

notificationRouter.get("/", authMiddleware, getNotifications);
notificationRouter.post("/read/:id", authMiddleware, readNotification);

module.exports = notificationRouter;
