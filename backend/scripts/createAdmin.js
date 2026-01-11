const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/user"); // Ensure the correct path

const createAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ role: "Admin" });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      const admin = new User({
        name: "Admin",
        email: "admin@society.com",
        password: hashedPassword,
        role: "Admin",
        isVerified: true,
        isApproved: true
      });
      await admin.save();
      console.log("Admin account created!");
    }
  } catch (error) {
    console.error("Error creating admin:", error);
  }
};

module.exports = createAdmin; // Export the function
