import React from "react";
import { Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/Profile.jpg";


export default function HeroSection() {
  return (
    <section id="home" className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-lg md:text-xl text-cyan-600 mb-2">
          M E R N   S T A C K   D E V E L O P E R 
        </h1>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
          Hi I'm <br />
          <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </h1>
        <p className="mt-5 text-slate-400 max-w-lg leading-relaxed">{personalInfo.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={personalInfo.resumeLink}
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium shadow-lg shadow-purple-600/25 transition"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium transition"
          >
            <FaGithub className="w-4 h-4" />
            Visit GitHub
          </a>
        </div>
      </div>

      <div className="flex justify-center">
  <div className="relative group">
    <div className="absolute -inset-1 rounded-full bg-linear-to-r from-purple-600 via-fuchsia-500 to-cyan-400 blur opacity-75 group-hover:opacity-100 transition duration-500" />
    <img
      src={profileImg}
      alt={personalInfo.name}
      className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-[#0b0d1e] shadow-2xl"
    />
  </div>
</div>

    </section>
  );
}
