const { Notifications } = require("../model/model");

const getNotifications = async (req, res) => {
  try {
    const data = await Notifications.findAll({
      order: [["createdAt", "DESC"]]
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const readNotification = async (req, res) => {
  try {
    await Notifications.update({ is_read: true }, { where: { notification_id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getNotifications, readNotification };
