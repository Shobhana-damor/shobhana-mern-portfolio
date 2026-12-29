
import express from "express";
import nodemailer from "nodemailer";
import Message from "../models/message.js";

const router = express.Router();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ""),
    },
});

router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name?.trim() || !email?.trim() || !message?.trim()) {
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

        // Send email using Gmail
        let emailSent = false;

        try {
            await transporter.sendMail({
                from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
                to: process.env.CONTACT_RECEIVER_EMAIL,
                replyTo: email.trim(),
                subject: `New Portfolio Message from ${name}`,
                text: `
Name: ${name}
Email: ${email}

Message:
${message}
                `,
                html: `
                    <h2>New Portfolio Contact Message</h2>
                    <p><b>Name:</b> ${name}</p>
                    <p><b>Email:</b> ${email}</p>
                    <p><b>Message:</b></p>
                    <p>${message.replace(/\n/g, "<br>")}</p>
                `,
            });

            emailSent = true;
            console.log("EMAIL SENT SUCCESSFULLY");

        } catch (emailError) {
            console.error("GMAIL ERROR:", emailError.message);
        }

        return res.status(201).json({
            success: true,
            emailSent,
            message: emailSent
                ? "Message saved and email sent successfully!"
                : "Message saved, but email could not be sent.",
        });

    } catch (error) {
        console.error("CONTACT API ERROR:", error);

        return res.status(500).json({
            success: false,
            error: error.message || "Failed to save message.",
        });
    }
});

export default router;
