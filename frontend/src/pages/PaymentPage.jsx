// PaymentPage.js
import { useRef,useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";

const PaymentPage = () => {
  const hasRun = useRef(false);
  const location = useLocation();
  const serviceProvider = location.state?.serviceProvider;

  const storedUser = JSON.parse(localStorage.getItem("user"));


  useEffect(() => {
    if (hasRun.current) return; // ✅ Prevent duplicate runs
    hasRun.current = true;

    const processPayment = async () => {
      try {
      const stripe = await loadStripe("pk_test_51R8czBR2WsIbZbWd2LupRgB2BJh8lhM9hqHoR8XpGhwbtFrUJPzeKBjB0GFTRzlYnWOPoOsb1vgi18rgrilTTd9Z00GlX9vumH");

      const res = await fetch("http://localhost:5000/api/payment/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: storedUser._id,
                       userEmail:storedUser.email,
                       userName:storedUser.name,
                       providerId: serviceProvider._id,
                      providerName:serviceProvider.name }),
      });

      const session = await res.json();

      if (session.url) {
        window.location.href = session.url; // ✅ fix: use direct URL if session.url exists
      } else{
        alert("Failed to initiate payment.");
      };
      }catch(err)
      {
        console.error("Error starting payment:", err);
        alert(result.error.message);
      }
    };

    processPayment();
  }, []);

  return <p>Redirecting to Stripe...</p>;
};

export default PaymentPage;
