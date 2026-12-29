
import express from "express";
import nodemailer from "nodemailer";
import Message from "../models/message.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name?.trim() || !email?.trim() || !message?.trim()) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        if (
            !process.env.GMAIL_USER ||
            !process.env.GMAIL_APP_PASSWORD ||
            !process.env.CONTACT_RECEIVER_EMAIL
        ) {
            return res.status(500).json({
                success: false,
                message: "Email configuration is missing on server."
            });
        }

        const savedMessage = await Message.create({
            name: name.trim(),
            email: email.trim(),
            message: message.trim()
        });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, "")
            }
        });

        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
            to: process.env.CONTACT_RECEIVER_EMAIL,
            replyTo: email.trim(),
            subject: `New Portfolio Message from ${name.trim()}`,
            text: `
Name: ${name.trim()}
Email: ${email.trim()}

Message:
${message.trim()}
            `
        });

        console.log("EMAIL SENT SUCCESSFULLY:", savedMessage._id);

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully!"
        });

    } catch (error) {
        console.error("CONTACT ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to send message."
        });
    }
});

export default router;
