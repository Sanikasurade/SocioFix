const User = require("../models/user");

// Get users based on role (if provided)
exports.getUsers = async (req, res) => {
  try {
    const { role } = req.query;
    const filter = role ? { role } : {}; // Apply role filter if provided
    const users = await User.find(filter);

     // Remove "uploads/" or "uploads\" from aadharCard field
     const updatedUsers = users.map(user => ({
      ...user.toObject(),
      aadharCard: user.aadharCard?.replace(/^uploads[\/\\]/, "") || "", 
    }));

    //res.status(200).json(users);
    res.status(200).json(updatedUsers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
};

// Update user approval status
exports.updateApprovalStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isApproved } = req.body;

    console.log("Received ID:", id);
console.log("Received isApproved:", isApproved);
    const updatedUser = await User.findByIdAndUpdate(id, { isApproved }, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }
    console.log("Updated User:", updatedUser);
    res.status(200).json(updatedUser);

  } catch (error) {
    res.status(500).json({ message: "Failed to update approval status", error: error.message });
  }
};

// exports.getAadharImage = (req, res) => {
//   const filePath = path.join(__dirname, "../uploads", req.params.filename); // Adjust path
//   console.log("Checking file path:", filePath); // Debugging
//   if (fs.existsSync(filePath)) {
//     res.sendFile(filePath);
//   } else {
//     console.error("Image not found:", filePath);
//     res.status(404).send("Image not found");
//   }
// };


// // Get all pending Service Providers
// exports.getPendingProviders = async (req, res) => {
//   try {
//     const pendingUsers = await User.find({ role: "Service Provider", isApproved: false });
//     res.json(pendingUsers);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// // Approve a Service Provider
// exports.approveProvider = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const user = await User.findById(id);
    
//     if (!user || user.role !== "Service Provider") {
//       return res.status(404).json({ message: "Service Provider not found" });
//     }

//     user.isApproved = true;
//     await user.save();
    
//     res.json({ message: "Service Provider approved successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
