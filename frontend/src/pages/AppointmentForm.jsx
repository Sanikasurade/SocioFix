import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";

const AppointmentForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const serviceProvider = location.state?.provider || {};

  // Retrieve user and token from localStorage/sessionStorage
  const storedUser = localStorage.getItem("user");
  const token = sessionStorage.getItem("token");

  // console.log("📌 Stored User:", storedUser);
  // console.log("📌 Token Retrieved:", token);

  const [formData, setFormData] = useState({
    user_id: "",
    service_provider_id: "",
    service_provider_name: "",
    name: "",
    contact: "",
    address: "",
    buildingNo: "",
    houseNo: "",
    date: "",
    time: "",
    issueDescription: "",
    paymentMode: "Cash",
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
    console.log("Confirm Appointment Clicked");

    const token = sessionStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || !token) {
      alert("Access denied, no token provided.");
      return;
    }

    if (storedUser.role !== "Admin" && storedUser.role !== "Society Member") {
      alert("Only Admins and Society Members can book an appointment.");
      return;
    }

    if (!serviceProvider?._id) {
      alert("Service Provider ID is missing. Please try again.");
      return;
    }

    if (formData.paymentMode === "Online") {
      // Store form data temporarily
      sessionStorage.setItem("appointmentFormData", JSON.stringify(formData));
      navigate("/payment", { state: { serviceProvider } });
      return;
    }

    // For other payment modes, continue booking
    await bookAppointment(storedUser, token);
  };
  const bookAppointment = async (storedUser, token) => {
    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append("address", formData.address);
    formDataToSend.append("buildingNo", formData.buildingNo);
    formDataToSend.append("houseNo", formData.houseNo);
    formDataToSend.append("date", formData.date);
    formDataToSend.append("time", formData.time);
    formDataToSend.append("issueDescription", formData.issueDescription);
    formDataToSend.append("paymentMode", formData.paymentMode);
    formDataToSend.append("user_id", storedUser._id);
    formDataToSend.append("service_provider_id", serviceProvider._id);
    formDataToSend.append("service_provider_name", serviceProvider.name);
    formDataToSend.append("issueImage", formData.issueImage);

    try {
      const response = await fetch(
        `http://localhost:5000/api/appointment/book?service_provider_id=${serviceProvider._id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formDataToSend,
        }
      );

      const result = await response.json();
      console.log("Response received:", result);

      if (response.ok) {
        alert("Appointment booked successfully! Check your email for details");
        navigate("/#"); // or home/dashboard
      } else {
        alert(result.message || "Error booking appointment");
      }
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("An error occurred while booking the appointment.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-gray-800 text-white shadow-lg rounded-lg p-8 max-w-4xl w-full">
        <h2 className="text-2xl font-bold text-center mb-6">
          Book Appointment
        </h2>

        <div className="mb-4 text-center">
          <h3 className="text-lg font-semibold">{serviceProvider.name}</h3>
          {/* <p className="text-sm text-gray-400">{serviceProvider._id}</p> */}
          <p className="text-sm text-gray-400">{serviceProvider.serviceName}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded-lg bg-gray-700"
              />
            </div>
            <div>
              <label className="block text-sm">Contact Number</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded-lg bg-gray-700"
              />
            </div>
            <div>
              <label className="block text-sm">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded-lg bg-gray-700"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm">Building No.</label>
                <input
                  type="text"
                  name="buildingNo"
                  value={formData.buildingNo}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg bg-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm">House No.</label>
                <input
                  type="text"
                  name="houseNo"
                  value={formData.houseNo}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg bg-gray-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm">Payment Mode</label>
              <select
                name="paymentMode"
                value={formData.paymentMode}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg bg-gray-700"
              >
                <option value="Cash">Cash</option>
                {/* <option value="UPI">UPI</option> */}
                <option value="Online">Online Payment</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm">Select Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-lg bg-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm">Select Time</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-lg bg-gray-700"
                >
                  <option value="">Select Time</option>
                  <option value="9:00 AM">9:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="3:00 PM">3:00 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm">Describe the Issue</label>
              <textarea
                name="issueDescription"
                value={formData.issueDescription}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg bg-gray-700"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm">Upload Issue Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-2 border rounded-lg bg-gray-700"
              />
              {formData.issueImage && (
                <div className="mt-2 border rounded-lg p-2 flex justify-center items-center w-full h-48 bg-gray-700">
                  <img
                    src={URL.createObjectURL(formData.issueImage)}
                    alt="Uploaded"
                    className="object-contain h-full w-full rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="col-span-2 flex justify-center">
            <button
              type="submit"
              className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 text-sm"
            >
              Confirm Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;
