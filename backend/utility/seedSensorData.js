const { SensorData } = require("../model/model.js");

const seedSensorData = async () => {
  try {
    const sensors = [
      {
        soil_moisture: 35.5,
        temperature: 24.2,
        humidity: 60.1,
      },
      {
        soil_moisture: 42.0,
        temperature: 26.8,
        humidity: 55.3,
      },
      {
        soil_moisture: 28.7,
        temperature: 22.5,
        humidity: 65.0,
      },
    ];

    for (let data of sensors) {
      await SensorData.create(data);
      console.log("✅ Sensor data inserted:", data);
    }

    console.log("🎉 Sensor seeding completed");
  } catch (error) {
    console.error("❌ Error seeding sensor data:", error);
  }
};

module.exports = seedSensorData;