"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Grid3X3, LayoutGrid, Search } from "lucide-react";
import { PROJECTS } from "@/data/projectsData";
import ProjectCard from "@/components/ui/ProjectCard";
import CategoryFilter from "@/components/ui/CategoryFilter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>("Show All");
  const [compact, setCompact] = useState(false);

  // Count per category
  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    PROJECTS.forEach((p) => {
      map[p.category] = (map[p.category] ?? 0) + 1;
    });
    return map;
  }, []);

  // Filtered list
  const filtered = useMemo(() => {
    if (activeCategory === "Show All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to project if hash in URL
  React.useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const headerOffset = 150; // Account for sticky header
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }, 500); // Wait for animations and data to load
    }
  }, []);

  return (
    <main className="min-h-screen text-black font-sans relative bg-[#E9E5DF]">
        <Navbar />

        {/* ─── PREMIUM VIDEO BACKGROUND (Contained to Hero) ─── */}
        <div className="absolute top-0 left-0 w-full h-screen z-0 bg-black">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          >
            <source src="/projectsvideo.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* ─── HERO CONTENT ─── */}
        <section className="relative w-full h-screen flex flex-col items-center justify-center z-10 pb-24 md:pb-0">
          <div className="container mx-auto px-6 md:px-12 text-center mt-12">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-blue-400 font-bold text-xs tracking-[0.5em] uppercase mb-6 inline-block"
            >

            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 1 }}
              className="text-[2.2rem] md:text-8xl font-black tracking-tighter leading-tight text-white mb-6 uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)] text-balance pb-4"
            >
              Mission-Critical Engineering
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-white/90 text-base md:text-xl max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] mb-12 md:mb-0"
            >
              Specializing in precision mechanical systems and advanced hydraulic solutions for defense, aerospace, and industrial domains.
            </motion.p>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-white/60 animate-bounce" />
            <span className="text-white/60 text-sm md:text-base font-medium tracking-wide">
              Keep scrolling
            </span>
          </motion.div>
        </section>

        {/* ─── WHITE CONTENT SECTION ─── */}
        <div className="relative z-20 bg-white min-h-screen shadow-[0_-20px_50px_rgba(0,0,0,0.15)] flex flex-col">
          <section className="py-8 bg-white border-b border-black/5">
            <div className="container mx-auto px-6 md:px-12 flex flex-col items-center gap-6">
              <div className="w-full flex justify-center">
                <CategoryFilter active={activeCategory} onChange={setActiveCategory} counts={counts} />
              </div>
              <div className="flex w-full items-center justify-between pt-4">
                <button onClick={() => setCompact(!compact)} className="flex items-center gap-3 text-black/50 hover:text-black">
                  {compact ? <Grid3X3 size={14} /> : <LayoutGrid size={14} />}
                  <span className="text-[9px] font-bold uppercase tracking-wider">{compact ? "Compact" : "Relaxed"}</span>
                </button>
                <div className="flex items-center gap-6">
                  <button className="text-black/50 hover:text-black">
                    <Search size={18} />
                  </button>
                  <span className="text-xs text-black/40 shrink-0 font-medium">
                    {filtered.length} project{filtered.length !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="container mx-auto max-w-7xl px-6 md:px-12 py-12 md:py-20 flex-grow">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeCategory}
                layout
                className={`grid gap-6 md:gap-10 ${compact ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : "grid-cols-1 md:grid-cols-3"}`}
              >
                {filtered.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </section>

          <Footer />
        </div>
      </main>
  );
};

export default ProjectsPage;
