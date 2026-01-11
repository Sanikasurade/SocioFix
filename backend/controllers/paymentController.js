
require("dotenv").config(); // load environment variables from .env
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY); // secure Stripe key
const Payment = require("../models/payment"); // Mongoose model

exports.createPaymentSession = async (req, res) => {
  try {
    const { userId, providerId, providerName, userEmail, userName } = req.body;

    // Create Stripe product and price
    const product = await stripe.products.create({
      name: "Society Service Appointment",
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: 100 * 100, // ₹100 in paise
      currency: "inr",
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: price.id, quantity: 1 }],
      mode: "payment",
      success_url: `${
        process.env.FRONTEND_URL
      }/payment-success?service_provider_id=${providerId}&service_provider_name=${encodeURIComponent(
        providerName
      )}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment-cancel`,
      customer_email: userEmail,
    });

    const newPayment = new Payment({
      userId,
      providerId,
      email: userEmail,
      name: userName,
      ServiceProviderName: providerName,
      amount: 100,
      currency: "INR",
      paymentMode: "Online",
      stripeSessionId: session.id,
      status: "success", // initial status
    });

    await newPayment.save();

    res.json({ url: session.url });
  } catch (error) {
    console.error("Payment session error:", error);
    res.status(500).json({ error: "Unable to create payment session" });
  }
};


