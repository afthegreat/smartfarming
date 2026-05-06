const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/psql.js");

// USERS
const Users = sequelize.define(
  "Users",
  {
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "users",
    timestamps: false,
  }
);

// SENSOR DATA
const SensorData = sequelize.define(
  "SensorData",
  {
    sensor_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    soil_moisture: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    temperature: {
      type: DataTypes.FLOAT,
    },
    humidity: {
      type: DataTypes.FLOAT,
    },
  },
  {
    tableName: "sensor_data",
    timestamps: true,
  }
);

// IRRIGATION LOGS
const IrrigationLogs = sequelize.define(
  "IrrigationLogs",
  {
    irrigation_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    status: {
      type: DataTypes.ENUM("ON", "OFF"),
      allowNull: false,
    },
    triggered_by: {
      type: DataTypes.ENUM("USER", "SYSTEM"),
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
    },
  },
  {
    tableName: "irrigation_logs",
    timestamps: true,
  }
);

// NOTIFICATIONS
const Notifications = sequelize.define(
  "Notifications",
  {
    notification_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("INFO", "WARNING"),
      defaultValue: "INFO",
    },
    is_read: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
    },
  },
  {
    tableName: "notifications",
    timestamps: true,
  }
);

// RELATIONS
Users.hasMany(IrrigationLogs, { foreignKey: "user_id" });
IrrigationLogs.belongsTo(Users, { foreignKey: "user_id" });

Users.hasMany(Notifications, { foreignKey: "user_id" });
Notifications.belongsTo(Users, { foreignKey: "user_id" });

module.exports = {
  Users,
  SensorData,
  IrrigationLogs,
  Notifications,
};