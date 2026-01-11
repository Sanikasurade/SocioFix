const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Society Member
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Service Provider
  providerName:{type:String,required: true},
  name:{type:String,required: true},
  email:{type:String,required: true},
  feedback: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Feedback", feedbackSchema);
