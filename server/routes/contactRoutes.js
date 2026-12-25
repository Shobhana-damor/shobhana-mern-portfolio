import express from "express";
import Message from "../models/message.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // 1. Database mein save karein
    const saved = await Message.create({ name, email, message });

    // 2. Gmail par notification bhejein (Web3Forms)
    if (process.env.WEB3FORMS_KEY) {
      const response = await fetch("https://web3forms.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_KEY,
          subject: `New Portfolio Message from ${name}`,
          from_name: name,
          email: email,
          message: message,
        }),
      });
      const result = await response.json();
      console.log("Web3Forms response:", result);
    }

    return res.status(201).json({ success: true, data: saved });
  } catch (err) {
    console.error("Contact error:", err);
    return res.status(500).json({ error: "Failed to save message." });
  }
});

export default router;
