const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: String,
  email: String,
  contact:String,
  flatNo: String,
  issueCategory: String,
  location: String,
  description: String,
  date: Date,
  urgency: String,
  issueImage: String,
  issueStatus: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending"
  }
});

module.exports = mongoose.model("Issue", issueSchema);
