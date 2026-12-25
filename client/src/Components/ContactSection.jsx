import React, { useState } from "react";
import axios from "axios";
import { Mail, MapPin, Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

export default function ContactSection() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState({ loading: false, text: "", error: false });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, text: "", error: false });

        try {
           const API_URL = import.meta.env.VITE_API_URL || "https://shobhana-mern-portfolio.onrender.com";

            // 1. MongoDB Atlas mein save karein
           await axios.post(`${API_URL}/api/contact`, formData);

            // 2. Gmail par email bhejein (Web3Forms API)
            try {
                await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        access_key: "a67f4376-181f-403c-b529-49cf88b1dc50",
                        subject: `New Portfolio Message from ${formData.name}`,
                        from_name: formData.name,
                        email: formData.email,
                        message: formData.message,
                    }),
                });
            } catch (emailErr) {
                console.error("Email error:", emailErr);
            }

            setStatus({ loading: false, text: "Message sent & saved! I will get back to you soon.", error: false });
            setFormData({ name: "", email: "", message: "" });
        } catch (err) {
            setStatus({
                loading: false,
                text: "Failed to save message. Please try again later.",
                error: true,
            });
        }
    };

    return (
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-white">Get In Touch</h2>
                <p className="text-slate-400 mt-1">Open for fresher roles, internships, and freelance projects</p>
            </div>

            <div className="grid md:grid-cols-5 gap-8 rounded-2xl bg-[#131631] border border-white/10 p-6 md:p-8">
                <div className="md:col-span-2 space-y-4">
                    <h3 className="text-xl font-semibold text-white">Connect With Me</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Feel free to reach out if you are looking for a dedicated MERN Stack developer or want to discuss a project.
                    </p>
                    <div className="space-y-3 pt-2 text-sm text-slate-300">
                        <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-purple-400" />
                            <span>{personalInfo.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-purple-400" />
                            <span>{personalInfo.location}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FaLinkedin className="w-4 h-4 text-purple-400" />
                            <span>
                                <a href="https://www.linkedin.com/in/shobhana-damor-611635229/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                    https://linkedin.com
                                </a>
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FaGithub className="w-4 h-4 text-purple-400" />
                            <span>
                                <a href="https://github.com/Shobhana-damor" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                    https://github.com/Shobhana-damor
                                </a>
                            </span>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-slate-400 mb-1.5">Full Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Your Name"
                                className="w-full px-4 py-2.5 rounded-lg bg-[#0b0d1e] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-slate-400 mb-1.5">Email Address</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="you@example.com"
                                className="w-full px-4 py-2.5 rounded-lg bg-[#0b0d1e] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs text-slate-400 mb-1.5">Your Message</label>
                        <textarea
                            rows="4"
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Write your message here..."
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0b0d1e] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={status.loading}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-sm font-medium text-white transition cursor-pointer"
                    >
                        <Send className="w-4 h-4" />
                        {status.loading ? "Sending..." : "Send Message"}
                    </button>
                    {status.text && (
                        <p className={`text-xs pt-1 ${status.error ? "text-amber-400" : "text-emerald-400"}`}>
                            {status.text}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
