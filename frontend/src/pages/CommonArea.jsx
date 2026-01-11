import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const CommonAreaIssueForm = () => {
   const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    flatNo: "",
    issueCategory: "",
    location: "",
    description: "",
    date: "",
    urgency: "Medium",
    issueImage: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, issueImage: file });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = sessionStorage.getItem("token");
    //console.log(sessionStorage.getItem("token"));
    const storedUser = JSON.parse(localStorage.getItem("user"));

    
    if (!storedUser || !token) {
      alert("Access denied, no token provided.");
      return;
    }
    

    if (storedUser.role !== "Society Member") {
      alert("Only Society Members can report issue.");
      return;
    }
    
   // const formDataObj = new FormData();
    const formDataToSend = new FormData();
    // Object.entries(formData).forEach(([key, value]) => {
    //   formDataObj.append(key, value);
    // });
    formDataToSend.append("name", formData.name);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append("location", formData.location);
    //formDataToSend.append("buildingNo", formData.buildingNo);
    formDataToSend.append("flatNo", formData.flatNo);
    formDataToSend.append("issueCategory", formData.issueCategory);
    formDataToSend.append("date", formData.date);
    formDataToSend.append("description", formData.description);
    //formDataToSend.append("paymentMode", formData.paymentMode);
    formDataToSend.append("user_id", storedUser._id); // Associate the booking with the user
    formDataToSend.append("urgency", formData.urgency); // Required field
    formDataToSend.append("issueImage", formData.issueImage);

    try {
      const response = await fetch("http://localhost:5000/api/issue/report", {
        method: "POST",
        headers: {
              //"Content-Type": "application/json",
             Authorization: `Bearer ${token}`,
           },
        body: formDataToSend,
      });

      const data = await response.json();
      //console.log("Response received:", data);
      if (response.ok) {
        alert("Issue reported successfully!");
        navigate("/#");
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Error reporting issue", error);
      alert("An error occurred while reporting the issue.");
    }
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg rounded-lg p-8 max-w-4xl w-full"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <h2 className="text-2xl font-bold text-center mb-6">Report Common Area Issue</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <label className="flex flex-col">Full Name
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </label>
          <label className="flex flex-col">Contact Number
            <input type="text" name="contact" value={formData.contact} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </label>
          <label className="flex flex-col">Flat Number
            <input type="text" name="flatNo" value={formData.flatNo} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </label>
          <label className="flex flex-col">Issue Category
            <select name="issueCategory" value={formData.issueCategory} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
              <option value="">Select Category</option>
              <option value="Lighting">Lighting</option>
              <option value="Sanitation">Leakages</option>
              <option value="Security">Maintenance</option>
              <option value="Maintenance">Other</option>
            </select>
          </label>
          <label className="flex flex-col">Location of Issue
            <input type="text" name="location" value={formData.location} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </label>
          <label className="flex flex-col">Date of Occurrence
            <input type="date" name="date" value={formData.date} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </label>
          <label className="flex flex-col">Urgency Level
            <select name="urgency" value={formData.urgency} onChange={handleChange} className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>
          <label className="flex flex-col">Attach Image
            <input type="file" accept="image/*" onChange={handleFileChange} className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
          </label>
          {formData.issueImage && (
                <div className="mt-2 border rounded-lg p-2 flex justify-center items-center w-full h-48 bg-gray-700">
                  <img src={URL.createObjectURL(formData.issueImage)} alt="Uploaded" className="object-contain h-full w-full rounded-lg" />
                </div>
              )}
          <label className="flex flex-col col-span-2">Detailed Description
            <textarea name="description" value={formData.description} onChange={handleChange} required className="p-2 border rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"></textarea>
          </label>
         
          <motion.button type="submit" className="col-span-2 bg-red-600 text-white py-1 px-4 rounded hover:bg-red-500 transition transform hover:scale-105 mx-auto" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            Submit Complaint
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default CommonAreaIssueForm;
