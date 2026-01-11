const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/feedbackController");

// Route to submit feedback
router.post("/submit", feedbackController.submitFeedback);
router.get("/getFeedbacks", feedbackController.getFeedback);

module.exports = router;
