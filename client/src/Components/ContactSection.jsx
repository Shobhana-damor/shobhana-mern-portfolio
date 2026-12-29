
import React, { useState } from "react";
import axios from "axios";
import { Mail, MapPin, Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

const API_URL = (
    import.meta.env.VITE_API_URL ||
    "https://shobhana-mern-portfolio.onrender.com"
).replace(/\/+$/, "");

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState({
        loading: false,
        text: "",
        error: false,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (status.loading) return;

        setStatus({
            loading: true,
            text: "",
            error: false,
        });

        try {
            const response = await axios.post(
                `${API_URL}/api/contact`,
                formData,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    timeout: 20000,
                }
            );

            if (!response.data?.success) {
                throw new Error(
                    response.data?.error || "Message could not be saved."
                );
            }

            setStatus({
                loading: false,
                text: response.data.emailSent
                    ? "Message sent successfully! I will contact you soon."
                    : "Message saved successfully! I will contact you soon.",
                error: false,
            });

            setFormData({
                name: "",
                email: "",
                message: "",
            });

        } catch (error) {
            console.error("Contact API Error:", error);
            console.error("Server Response:", error.response?.data);

            setStatus({
                loading: false,
                text:
                    error.response?.data?.error ||
                    "Unable to send message. Please try again.",
                error: true,
            });
        }
    };

    return (
        <section
            id="contact"
            className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10"
        >
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-white">
                    Get In Touch
                </h2>

                <p className="text-slate-400 mt-1">
                    Open for fresher roles, internships, and freelance projects
                </p>
            </div>

            <div className="grid md:grid-cols-5 gap-8 rounded-2xl bg-[#131631] border border-white/10 p-6 md:p-8">

                <div className="md:col-span-2 space-y-4">
                    <h3 className="text-xl font-semibold text-white">
                        Connect With Me
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed">
                        Feel free to reach out if you are looking for a
                        dedicated MERN Stack developer or want to discuss
                        a project.
                    </p>

                    <div className="space-y-3 pt-2 text-sm text-slate-300">

                        <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-purple-400" />

                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="text-slate-300 hover:text-purple-400 transition"
                            >
                                {personalInfo.email}
                            </a>
                        </div>

                        <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-purple-400" />
                            <span>{personalInfo.location}</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaLinkedin className="w-4 h-4 text-purple-400" />
                            <a
                                href="https://www.linkedin.com/in/shobhana-damor-611635229/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:underline"
                            >
                                LinkedIn
                            </a>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaGithub className="w-4 h-4 text-purple-400" />
                            <a
                                href="https://github.com/Shobhana-damor"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:underline"
                            >
                                GitHub
                            </a>
                        </div>

                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="md:col-span-3 space-y-4"
                >

                    <div className="grid sm:grid-cols-2 gap-4">

                        <div>
                            <label className="block text-xs text-slate-400 mb-1.5">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                required
                                maxLength={100}
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className="w-full px-4 py-2.5 rounded-lg bg-[#0b0d1e] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs text-slate-400 mb-1.5">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                required
                                maxLength={254}
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full px-4 py-2.5 rounded-lg bg-[#0b0d1e] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                        </div>

                    </div>

                    <div>
                        <label className="block text-xs text-slate-400 mb-1.5">
                            Your Message
                        </label>

                        <textarea
                            name="message"
                            rows="4"
                            required
                            maxLength={5000}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0b0d1e] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status.loading}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-sm font-medium text-white transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="w-4 h-4" />

                        {status.loading ? "Sending..." : "Send Message"}
                    </button>

                    {status.text && (
                        <p
                            role="status"
                            className={`text-xs pt-1 ${status.error
                                    ? "text-red-400"
                                    : "text-emerald-400"
                                }`}
                        >
                            {status.text}
                        </p>
                    )}

                </form>
            </div>
        </section>
    );
}
