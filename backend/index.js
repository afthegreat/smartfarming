const express = require("express");
const { connectSDB } = require("./config/psql.js");
const seedUsers = require("./utility/seedUsers.js");
const seedSensorData = require("./utility/seedSensorData.js");
const authRouter = require("./routes/authRoutes.js");
const cors = require("cors");


// load models
require("./model/model.js");

const app = express();

const cookieParser = require("cookie-parser");
const dashboardRouter = require("./routes/dashboardRoutes.js");
const sensorRouter = require("./routes/sensorRoutes.js");
const irrigationRouter = require("./routes/irrigationRoutes.js");
const notificationRouter = require("./routes/notificationRoutes.js");

// ✅ middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// ✅ routes
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.use("/api/auth", authRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/sensors", sensorRouter);
app.use("/api/irrigation", irrigationRouter);
app.use("/api/notifications", notificationRouter);

// ✅ start server
const startServer = async () => {
  await connectSDB();
  await seedUsers();
  await seedSensorData();

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
};

startServer();