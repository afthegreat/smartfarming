const { IrrigationLogs, Notifications } = require("../model/model");

const toggleIrrigation = async (req, res) => {
  try {
    const { status } = req.body;
    const user_id = req.user.id;
    
    const irrigation = await IrrigationLogs.create({
      status,
      triggered_by: "USER",
      user_id
    });

    await Notifications.create({
      message: `Irrigation turned ${status}`,
      type: "INFO",
      user_id
    });

    res.json({ success: true, irrigation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { toggleIrrigation };
