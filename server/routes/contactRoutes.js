
import express from "express";
import Message from "../models/message.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validate fields
        if (
            !name?.trim() ||
            !email?.trim() ||
            !message?.trim()
        ) {
            return res.status(400).json({
                success: false,
                error: "Please fill all fields.",
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                error: "Please enter a valid email address.",
            });
        }

        // Save in MongoDB
        const savedMessage = await Message.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            message: message.trim(),
        });

        console.log("Contact message saved:", savedMessage._id);

        // Send email using Web3Forms
        let emailSent = false;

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
                            from_name: name.trim(),
                            email: email.trim(),
                            message: message.trim(),
                        }),
                    }
                );

                const result = await response.json();

                emailSent = response.ok && result.success === true;

                console.log("Web3Forms result:", result);

            } catch (emailError) {
                console.error("Email sending failed:", emailError.message);
            }
        } else {
            console.log("WEB3FORMS_KEY is missing.");
        }

        // Always return success if MongoDB save succeeded
        return res.status(201).json({
            success: true,
            message: "Your message has been saved successfully!",
            emailSent,
            data: {
                id: savedMessage._id,
                name: savedMessage.name,
                email: savedMessage.email,
            },
        });

    } catch (error) {
        console.error("CONTACT API ERROR:", error);

        return res.status(500).json({
            success: false,
            error: error.message || "Something went wrong.",
        });
    }
});

export default router;
