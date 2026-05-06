const bcrypt = require("bcrypt");
const { Users } = require("../model/model.js");

const seedUsers = async () => {
  try {
    const users = [
      { username: "farmer1", password: "1234" },
      { username: "farmer2", password: "1234" },
      { username: "farmer3", password: "1234" },
    ];

    for (let user of users) {
      // check if user already exists
      const existing = await Users.findOne({
        where: { username: user.username },
      });

      if (!existing) {
        const hashedPassword = await bcrypt.hash(user.password, 10);

        await Users.create({
          username: user.username,
          password: hashedPassword,
        });

        console.log(`✅ Created user: ${user.username}`);
      } else {
        console.log(`⚠️ User already exists: ${user.username}`);
      }
    }
  } catch (error) {
    console.error("❌ Error seeding users:", error);
  }
};

module.exports = seedUsers;