require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");

const app = express();
app.use(cors());
app.use(express.json());

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working ✔️ (Stripe Ready)");
});

// Create Stripe checkout session
app.post("/create-checkout-session", async (req, res) => {
  const { book } = req.body;

  // frontend se jo book aayi usko match karne ke liye
  const priceMap = {
    "Atomic Habits": process.env.PRICE_ATOMIC,
    "Rich Dad Poor Dad": process.env.PRICE_RICHDAD,
    "Think & Grow Rich": process.env.PRICE_THINKGROW,
  };

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceMap[book],
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:5500/frontend/success.html",
      cancel_url: "http://localhost:5500/frontend/cancel.html",
    });

    return res.json({ url: session.url });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Backend running at http://localhost:${process.env.PORT}`)
);
