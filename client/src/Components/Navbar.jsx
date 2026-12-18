import React, { useState } from "react";
import { Code2, Menu, X } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },

    ];

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0d1e]/90 border-b border-white/10">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-2 font-bold text-lg text-white">
                    <span className="bg-linear-to-r text-lg from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">{personalInfo.name}</span>
                </a>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="hover:text-purple-400 transition"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="px-5 py-2 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-cyan-400 hover:from-purple-500 hover:to-indigo-500 text-white font-medium shadow-lg shadow-purple-600/25 transition"
                    >
                        Hire Me
                    </a>
                </nav>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                    className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-[#0b0d1e] border-b border-white/10 px-6 py-4 space-y-3">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block py-2 text-sm text-slate-300 hover:text-purple-400 transition"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-1.5 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-cyan-400 hover:from-purple-500 hover:to-indigo-500 text-white font-medium shadow-lg shadow-purple-600/25 transition"
                    >
                        Hire Me
                    </a>
                </div>
            )}
        </header>
    );
}



