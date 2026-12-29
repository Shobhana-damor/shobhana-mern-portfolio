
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

        // 2. Send email through Web3Forms
        let emailSent = false;

        if (!process.env.WEB3FORMS_KEY) {
            console.error("WEB3FORMS_KEY is missing in Render.");
        } else {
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

                // Read as text first, so HTML cannot crash JSON parsing
                const responseText = await response.text();

                console.log("WEB3FORMS STATUS:", response.status);
                console.log("WEB3FORMS RESPONSE:", responseText);

                try {
                    const result = JSON.parse(responseText);

                    if (response.ok && result.success === true) {
                        emailSent = true;
                        console.log("EMAIL SENT SUCCESSFULLY");
                    } else {
                        console.error("WEB3FORMS FAILED:", result);
                    }
                } catch (parseError) {
                    console.error(
                        "WEB3FORMS RETURNED NON-JSON RESPONSE:",
                        responseText.slice(0, 500)
                    );
                }
            } catch (emailError) {
                console.error("EMAIL REQUEST ERROR:", emailError.message);
            }
        }

        // 3. Return success even if email fails
        return res.status(201).json({
            success: true,
            message: "Message saved successfully!",
            emailSent,
        });

    } catch (err) {
        console.error("CONTACT API ERROR:", err.stack || err.message);

        return res.status(500).json({
            success: false,
            error: err.message || "Failed to save message.",
        });
    }
});

export default router;
