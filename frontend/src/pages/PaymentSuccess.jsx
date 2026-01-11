import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const called = useRef(false); // prevent multiple runs

  const queryParams = new URLSearchParams(location.search);
  const service_provider_id = queryParams.get("service_provider_id");
  const service_provider_name = queryParams.get("service_provider_name"); // assuming you pass it in URL

  useEffect(() => {
    if (called.current) return; // ensure single call
    called.current = true;

    const formData = JSON.parse(sessionStorage.getItem("appointmentFormData"));
    const token = sessionStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user"));

    const bookAppointmentAfterPayment = async () => {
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
      formDataToSend.append("service_provider_id", service_provider_id);
      formDataToSend.append("service_provider_name", service_provider_name); // ✅ from URL
      formDataToSend.append("issueImage", formData.issueImage);

      try {
        const res = await fetch(
          `http://localhost:5000/api/appointment/book?service_provider_id=${service_provider_id}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: formDataToSend,
          }
        );

        const result = await res.json();
        console.log("Response received:", result);

        if (res.ok) {
          alert("Appointment booked successfully after payment!");
          sessionStorage.removeItem("appointmentFormData"); // ✅ Clear form data to prevent rebooking
          navigate("/#"); // or your confirmation route
        } else {
          console.error("Booking failed:", result);
          alert("Payment succeeded, but booking failed.");
        }
      } catch (err) {
        console.error("Booking error:", err);
        alert("An error occurred during booking.");
      }
    };

    if (formData && service_provider_id && service_provider_name) {
      bookAppointmentAfterPayment();
    } else {
      console.warn("Missing formData or service provider details");
    }
  }, []);

  return <p>Finalizing your appointment...</p>;
};

export default PaymentSuccess;
