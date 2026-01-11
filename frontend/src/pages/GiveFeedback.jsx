// export default GiveFeedback;

import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import feedback from "../assets/feedback.png";

// Floating Animation
const floatingVariants = {
  float: {
    y: [0, 15, 0], // Moves up and down
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const GiveFeedback = () => {
  const location = useLocation();
  const serviceProvider = location.state?.provider || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
    rating: 0,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRating = (value) => {
    setFormData({ ...formData, rating: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = sessionStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || !token) {
      alert("Access denied, no token provided.");
      return;
    }

    if (storedUser.role !== "Society Member") {
      alert("Only Society Members can give feedback.");
      return;
    }

    if (!storedUser._id || !serviceProvider?._id) {
      alert("User or Service Provider information is missing.");
      return;
    }

    //setLoading(true);
    // Log the request payload
    const payload = {
      userId: storedUser._id,
      providerId: serviceProvider._id,
      providerName: serviceProvider.name,
      name: formData.name,
      email: formData.email,
      feedback: formData.feedback,
      rating: formData.rating,
      role: storedUser.role, // Ensure role is passed
    };

    console.log("Submitting Feedback Payload:", payload);

    try {
      const response = await fetch(
        "http://localhost:5000/api/feedback/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      console.log("Server Response:", data);

      if (response.ok) {
        alert("Feedback submitted successfully!");
        setFormData({ name: "", email: "", feedback: "", rating: 0 });
      } else {
        alert(data.message || "Failed to submit feedback.");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <motion.div
      className="relative min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Floating Background Image */}
      <motion.img
        src={feedback}
        alt="Floating"
        className="absolute bottom-15 right-20 opacity-90 dark:opacity-50"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        variants={floatingVariants}
        whileHover={{ scale: 1.1 }}
      />

      {/* Feedback Form */}
      <motion.div
        className="relative z-10 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md text-center"
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Give Feedback
        </h2>
        {serviceProvider?._id && (
          <motion.div
            className="mb-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-md"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-semibold text-gray-700 dark:text-white">
              {serviceProvider.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {serviceProvider.service}
            </p>
          </motion.div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={30}
                className={`cursor-pointer transition-all ${
                  star <= formData.rating
                    ? "text-yellow-500"
                    : "text-gray-300 dark:text-gray-600"
                }`}
                onClick={() => handleRating(star)}
              />
            ))}
          </div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <textarea
            name="feedback"
            placeholder="Give your feedback here..."
            required
            value={formData.feedback}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
          ></textarea>
          <motion.button
            type="submit"
            className={`w-full py-2 rounded transition transform ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-500 hover:scale-105"
            }`}
            whileHover={!loading ? { scale: 1.1 } : {}}
            whileTap={{ scale: 0.9 }}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default GiveFeedback;
