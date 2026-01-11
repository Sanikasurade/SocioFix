// const Feedback = require("../models/Feedback");

// // Submit Feedback - Only Society Members Can Submit
// exports.submitFeedback = async (req, res) => {
//   try {
//     const { userId, providerId, feedback, rating } = req.body;

//     if (!userId || !providerId || !feedback || !rating) {
//       return res.status(400).json({ message: "All fields are required." });
//     }

//     // Check if user exists and is a society member
//     const user = await User.findById(userId);
//     if (!user || user.role !== "society_member") {
//       return res.status(403).json({ message: "Only society members can give feedback." });
//     }

//     // Check if provider exists
//     const provider = await User.findById(providerId);
//     if (!provider) {
//       return res.status(404).json({ message: "Service provider not found." });
//     }

//     // Save feedback
//     const newFeedback = new Feedback({
//       userId,
//       providerId,
//       feedback,
//       rating,
//     });

//     await newFeedback.save();
//     res.status(201).json({ message: "Feedback submitted successfully." });

//   } catch (error) {
//     console.error("Feedback submission error:", error);
//     res.status(500).json({ message: "Server error." });
//   }
// };

// // Get Feedback for a Specific Provider
// exports.getFeedbackByProvider = async (req, res) => {
//   try {
//     const { providerId } = req.params;

//     if (!providerId) {
//       return res.status(400).json({ message: "Provider ID is required." });
//     }

//     const feedbacks = await Feedback.find({ providerId }).populate("userId", "name email");
    
//     res.status(200).json(feedbacks);
//   } catch (error) {
//     console.error("Error fetching feedback:", error);
//     res.status(500).json({ message: "Server error." });
//   }
// };

const Feedback = require("../models/Feedback");

// Submit Feedback - Only Society Members Can Submit
exports.submitFeedback = async (req, res) => {
  try {
    const { userId, providerId,providerName,name,email, feedback, rating, role } = req.body;
    console.log(providerName);

    if (!userId || !providerId || !providerName || !name ||!email || !feedback || rating === undefined) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Validate that only Society Members can submit feedback
    // if (role !== "society_member") {
    //   return res.status(403).json({ message: "Only society members can give feedback." });
    // }

    // Save feedback directly
    const newFeedback = new Feedback({ userId, providerId,providerName, name,email,feedback, rating });
    await newFeedback.save();

    res.status(201).json({ message: "Feedback submitted successfully." });
  } catch (error) {
    console.error("Feedback submission error:", error.message);
    res.status(500).json({ message: "Server error." });
  }
};

//Get Feedback for a Specific Provider
exports.getFeedback = async(req,res)=>{
  try{
    const feedbacks = await Feedback.find();
      res.status(200).json(feedbacks);
  }
  catch(error)
  {
    res.status(500).json({ message: "Failed to fetch feedbacks", error: error.message });
  }
}