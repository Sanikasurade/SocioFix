// const mongoose = require("mongoose");

// const appointmentSchema = new mongoose.Schema({
//   user_id: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//   },
//   service_provider_id: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User", // Assuming Service Providers are also stored in User collection
//     required: true,
//   },
//   user_email:{type: String, required: true},
//   service_provider_name:{type: String, required: true},
//   name: { type: String, required: true },
//   contact: { type: String, required: true },
//   address: { type: String, required: true },
//   buildingNo: { type: String },
//   houseNo: { type: String },
//   date: { type: String, required: true },
//   time: { type: String, required: true },
//   issueDescription: { type: String, required: true },
//   paymentMode: { type: String, enum: ["Cash", "UPI", "Online"], required: true },
//   issueImage: { type: String }, // URL of uploaded image
//   createdAt: { type: Date, default: Date.now },
// });

// module.exports = mongoose.model("Appointment", appointmentSchema);



const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  service_provider_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  user_email: { type: String, required: true },
  service_provider_name: { type: String, required: true },
  name: { type: String, required: true },
  contact: { type: String, required: true },
  address: { type: String, required: true },
  buildingNo: { type: String },
  houseNo: { type: String },
  date: { type: String, required: true },
  time: { type: String, required: true },
  issueDescription: { type: String, required: true },
  paymentMode: { type: String, enum: ["Cash", "UPI", "Online"], required: true },
  issueImage: { type: String },
  status: {
    type: String,
    enum: ["Not Confirmed", "Confirmed", "Cancelled"],
    default: "Not Confirmed",
    required: true
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Appointment", appointmentSchema);
