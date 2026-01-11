const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  email:String,
  name:String,
  ServiceProviderName:String,
  amount: Number,
  currency: String,
  paymentMode: String,
  stripeSessionId: String,
  status: { type: String, default: 'success' }, // pending, success, failed
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);
