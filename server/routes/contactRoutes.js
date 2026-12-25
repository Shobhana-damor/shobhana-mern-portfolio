
import express from "express";
import Message from "../models/message.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        error: "All fields are required.",
      });
    }

    // 1. Save message in MongoDB
    const saved = await Message.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    // 2. Send email notification through Web3Forms
    if (process.env.WEB3FORMS_KEY) {
      try {
        const response = await fetch(
          "https://api.web3forms.com/submit",
          {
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
          }
        );

     const responseText = await response.text();

console.log("Web3Forms status:", response.status);
console.log("Web3Forms response:", responseText);

try {
  const result = JSON.parse(responseText);
  console.log("Web3Forms result:", result);
} catch (error) {
  console.log("Web3Forms returned invalid JSON");
}

      } catch (emailError) {
        console.error("Email notification failed:", emailError);
      }
    }

    return res.status(201).json({
      success: true,
      message: "Message saved successfully!",
      data: saved,
    });

  } catch (err) {
    console.error("Contact error:", err);

    return res.status(500).json({
      success: false,
      error: err.message || "Failed to save message.",
    });
  }
});

export default router;
