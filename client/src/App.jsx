import React, { Suspense, lazy } from "react";
import Navbar from "./Components/NAvbar";
import HeroSection from "./Components/HeroSection";
import RevealOnScroll from "./Components/RevealOnScroll";

const AboutSection = lazy(() => import("./Components/AboutSection"));
const SkillsSection = lazy(() => import("./Components/SkillsSection"));
const ProjectsSection = lazy(() => import("./Components/ProjectsSection"));
const ExperienceSection = lazy(() => import("./Components/ExperienceSection"));
const ContactSection = lazy(() => import("./Components/ContactSection"));

const SectionLoader = () => (
  <div className="max-w-6xl mx-auto px-6 py-16">
    <div className="h-44 rounded-xl bg-[#131631] animate-pulse border border-white/10" />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0d1e] text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      <HeroSection />

      <Suspense fallback={<SectionLoader />}>
        
        <RevealOnScroll>
          <SkillsSection />
        </RevealOnScroll>
        <RevealOnScroll delay={100}>
          <ProjectsSection />
        </RevealOnScroll>
        <RevealOnScroll delay={100}>
          <ExperienceSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <AboutSection />
        </RevealOnScroll>
        <RevealOnScroll delay={100}>
          <ContactSection />
        </RevealOnScroll>
      </Suspense>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Shobhana. Built with MERN Stack.
      </footer>
    </div>
  );
}
