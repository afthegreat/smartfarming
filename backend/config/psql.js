const { Sequelize } = require("sequelize");
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "..", ".env"),
});

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false,
  }
);

const connectSDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully with Sequelize");

    await sequelize.sync({ alter: true });
    console.log("✅ All models synced with the database");
  } catch (error) {
    console.error("❌ Unable to connect to database:", error);
  }
};

module.exports = { sequelize, connectSDB };