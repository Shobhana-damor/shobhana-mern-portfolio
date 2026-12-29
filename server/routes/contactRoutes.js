
import express from "express";
import nodemailer from "nodemailer";
import Message from "../models/message.js";

const router = express.Router();

const transporter = nodemailer.createTransport({
    service: "gmail",
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ""),
    },
});

router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !message?.trim()
        ) {
            return res.status(400).json({
                success: false,
                error: "All fields are required.",
            });
        }

        // Save message in MongoDB
        const savedMessage = await Message.create({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
        });

        console.log("Contact message saved:", savedMessage._id);

        // Respond immediately after saving
        res.status(201).json({
            success: true,
            emailSent: false,
            message: "Message saved successfully! I will contact you soon.",
        });

        // Send email in background (does not delay response)
        if (
            !process.env.GMAIL_USER ||
            !process.env.GMAIL_APP_PASSWORD ||
            !process.env.CONTACT_RECEIVER_EMAIL
        ) {
            console.error("Gmail environment variables are missing.");
            return;
        }

        transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
            to: process.env.CONTACT_RECEIVER_EMAIL,
            replyTo: email.trim(),
            subject: `New Portfolio Message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        })
        .then(() => {
            console.log("EMAIL SENT SUCCESSFULLY");
        })
        .catch((error) => {
            console.error("GMAIL ERROR:", error.message);
        });

    } catch (error) {
        console.error("CONTACT API ERROR:", error);

        if (!res.headersSent) {
            return res.status(500).json({
                success: false,
                error: error.message || "Failed to save message.",
            });
        }
    }
});

export default router;
