import express from "express";
import Message from "../models/message.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const saved = await Message.create({ name, email, message });
    return res.status(201).json({ success: true, data: saved });
  } catch (err) {
    return res.status(500).json({ error: "Failed to save message." });
  }
});

export default router;
