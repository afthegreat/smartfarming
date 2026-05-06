const { SensorData, IrrigationLogs } = require("../model/model");

const getDashboard = async (req, res) => {
  try {
    const latestSensor = await SensorData.findOne({ order: [["createdAt", "DESC"]] });
    const latestIrrigation = await IrrigationLogs.findOne({ order: [["createdAt", "DESC"]] });

    res.json({
      sensor: latestSensor || { soil_moisture: 0, temperature: 0, humidity: 0 },
      irrigation: latestIrrigation || { status: "OFF" }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getDashboard };
