
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Users } = require("../model/model");
const { sequelize } = require("../config/psql");

const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.json({ success: false, message: "Both fields are required" });
  }

  const t = await sequelize.transaction();
  try {
    const user = await Users.findOne({
      where: { username },
      transaction: t,
    });

    if (!user) {
      await t.rollback();
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
// Wrong password
if (!isMatch) {

  await t.rollback();
  return res.status(401).json({
    success: false,
    message: "Invalid email or password"
  });
}

 
    // Extract role names

    // Sign token
    const token = jwt.sign(
      { id: user.user_id, username: user.username},
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    await t.commit();

res.cookie("token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  path: "/",
  maxAge: 24 * 60 * 60 * 1000
});
    // Response
    return res.json({
      success: true,
      message: "Login successful",
    });
  }catch (error) {

  if (!t.finished) {
    await t.rollback();
  }

  return res.json({
    success: false,
    message: "Internal server error"
  });
}

};

const me = async (req, res) => {
  try {
    const user = await Users.findByPk(req.user.id);
    if (!user) return res.status(401).json({ success: false, message: "User not found" });
    
    res.json({ success: true, user: { id: user.user_id, username: user.username } });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/"
  });
  return res.json({ success: true, message: "Logged out successfully" });
};

module.exports = { login, me, logout };
