const { SensorData, Notifications, IrrigationLogs } = require("../model/model");

const getSensors = async (req, res) => {
  try {
    const data = await SensorData.findAll({
      limit: 20,
      order: [["createdAt", "DESC"]]
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const simulateSensors = async (req, res) => {
  try {
    const { soil_moisture, temperature, humidity } = req.body;
    const user_id = req.user.id;

    const sensor = await SensorData.create({
      soil_moisture, temperature, humidity
    });

    let autoIrrigated = false;
    if (soil_moisture < 30) {
      await Notifications.create({
        message: "⚠ Low soil moisture detected!",
        type: "WARNING",
        user_id
      });

      await IrrigationLogs.create({
        status: "ON",
        triggered_by: "SYSTEM",
        user_id
      });

      await Notifications.create({
        message: "ℹ Irrigation started automatically by system.",
        type: "INFO",
        user_id
      });
      autoIrrigated = true;
    }

    res.json({ success: true, sensor, autoIrrigated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getSensors, simulateSensors };
