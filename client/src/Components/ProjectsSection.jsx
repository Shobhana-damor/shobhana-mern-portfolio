import React from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "../data/portfolioData";


export default function ProjectsSection() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
        <p className="text-slate-400 mt-1">My recent full-stack MERN work</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="rounded-xl bg-[#131631] border border-white/10 hover:border-purple-500/40 overflow-hidden flex flex-col justify-between transition"
          >
            <div>
              <div className={`h-36 bg-linear-to-br ${project.gradient} p-5 flex items-end border-b border-white/10`}>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#0b0d1e]/80 text-purple-300 border border-purple-400/20">
                  Full-Stack App
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{project.description}</p>
              </div>
            </div>

            <div className="px-6 pb-6 flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-purple-600 hover:bg-purple-500 text-xs font-medium text-white transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-white/15 hover:bg-white/5 text-xs font-medium text-slate-200 transition"
              >
                <FaGithub className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
