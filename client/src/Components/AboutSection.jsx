import React from "react";
import { User, Sparkles } from "lucide-react";
import { aboutData, personalInfo } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">{aboutData.heading}</h2>
        <p className="text-slate-400 mt-1">{aboutData.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-5 gap-8 items-start">
        <div className="md:col-span-3 rounded-2xl bg-[#131631] border border-white/10 p-6 md:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-purple-300 bg-purple-500/15 border border-purple-500/20 px-3 py-1 rounded-full">
            <User className="w-3.5 h-3.5" />
            <span>Who I Am</span>
          </div>

          {aboutData.bio.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm sm:text-base text-slate-300 leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-medium text-white transition"
            >
              View Projects
            </a>
            <a
              href={personalInfo.resumeLink}
              download
              className="px-5 py-2.5 rounded-lg border border-white/15 hover:bg-white/5 text-sm font-medium text-slate-200 transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
          {aboutData.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-[#131631] border border-white/10 hover:border-purple-500/40 p-4 flex items-center justify-between transition"
            >
              <span className="text-xs text-slate-400 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                {item.label}
              </span>
              <span className="text-sm font-semibold text-white">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
