import React from "react";
import { Layout, Server, Database } from "lucide-react";
import { skillsData } from "../data/portfolioData";

const icons = {
  Frontend: <Layout className="w-5 h-5 text-purple-400" />,
  Backend: <Server className="w-5 h-5 text-indigo-400" />,
  "Database & Tools": <Database className="w-5 h-5 text-cyan-400" />,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">Tech Stack & Skills</h2>
        <p className="text-slate-400 mt-1">Technologies I use to build end-to-end applications</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {skillsData.map((group) => (
          <div
            key={group.category}
            className="rounded-xl bg-[#131631] border border-white/10 hover:border-purple-500/40 p-6 transition"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">{icons[group.category]}</div>
              <h3 className="text-lg font-semibold text-white">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#1c2042] text-slate-200 border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
