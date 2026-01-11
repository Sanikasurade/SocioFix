const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  role: {
    type: String,
    enum: ["Society Member", "Service Provider", "Admin"],
    required: true,
  },
  flatNumber: String,
  buildingNumber: String,
  serviceName: String,
  experience: String,
  // availability: String,
  // pricing: String,
  aadharCard: { type: String },
  isVerified: { type: Boolean, default: false },
  isApproved: { type: Boolean, default: false }, // Ensure this exists
  verificationCode: String,
});

module.exports = mongoose.model("User", UserSchema);
