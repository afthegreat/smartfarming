const express = require("express");
const authRouter = express.Router();
const { login, me, logout } = require("../controller/authcontroller");
const authMiddleware = require("../middlewares/authMiddleware");

authRouter.post("/login", login);
authRouter.get("/me", authMiddleware, me);
authRouter.post("/logout", authMiddleware, logout);

module.exports = authRouter;
