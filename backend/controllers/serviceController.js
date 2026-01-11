const User = require("../models/user");

// Fetch all plumbers (Service Providers with Plumbing service)
exports.getPlumbers = async (req, res) => {
    try {
      const plumbers = await User.find({ role: "Service Provider", serviceName: "Plumber",isApproved :true });
      res.status(200).json(plumbers);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  // Fetch all Electricians (Service Providers with Plumbing service)
exports.getElectricians = async (req, res) => {
  try {
    const electricians = await User.find({ role: "Service Provider", serviceName: "Electrician",isApproved :true });
    res.status(200).json(electricians);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


  // Fetch all Handymans (Service Providers with Plumbing service)
  exports.getHandymans = async (req, res) => {
    try {
      const handymans = await User.find({ role: "Service Provider", serviceName: "Handyman",isApproved :true });
      res.status(200).json(handymans);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };