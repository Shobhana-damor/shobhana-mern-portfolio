import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experienceData } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">Experience & Education</h2>
        <p className="text-slate-400 mt-1">My journey and qualifications</p>
      </div>

      <div className="relative border-l-2 border-purple-500/40 ml-3 space-y-8">
        {experienceData.map((item) => (
          <div key={item.id} className="relative pl-8">
            <span className="absolute -left-2.25 top-1.5 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-[#0b0d1e]" />
            <div className="rounded-xl bg-[#131631] border border-white/10 p-5">
              <div className="flex items-center gap-2 text-purple-400 text-xs font-medium mb-1">
                {item.type === "work" ? <Briefcase className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
                <span>{item.organization}</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{item.role}</h3>
              <p className="text-sm text-slate-400 mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
