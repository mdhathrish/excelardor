"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projectsData";

const Projects = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Continuous scroll value
  const x = useMotionValue(0);
  // Spring for natural momentum and smooth ease
  const springX = useSpring(x, { stiffness: 100, damping: 30, mass: 1 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // AUTO-SCROLL LOGIC
  useEffect(() => {
    if (isDragging || isHovered) return;

    let animationFrame: number;
    const scrollSpeed = 1.4; // Smooth constant velocity

    const animate = () => {
      x.set(x.get() - scrollSpeed);
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isDragging, isHovered]);

  const cardSpacing = 200; // Tighter spacing for overlap
  const totalWidth = PROJECTS.length * cardSpacing;

  return (
    <section
      id="projects"
      className="py-10 md:py-12 relative overflow-hidden bg-[#F2EDE7] touch-pan-y"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-6 md:px-12 mb-0 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-4xl text-black">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >

              {/* <span className="text-blue-600 font-bold text-[11px] md:text-[13px] tracking-[0.3em] uppercase">
                Showcase
              </span> */}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[2.8rem] md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] text-balance break-words"
            >
              Mission-Critical <br />
              <span className="text-black/20 italic font-extralight tracking-tighter">Engineering</span>
            </motion.h2>
          </div>
        </div>
      </div>

      {/* 3D CAROUSEL CONTAINER */}
      <div
        ref={containerRef}
        className="relative w-full h-[480px] md:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: "1200px" }}
      >
        {/* Transparent Drag Layer */}
        <motion.div
          drag="x"
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          style={{ x }}
          className="absolute inset-0 z-40 pointer-events-auto"
        />

        {/* The Actual Cards */}
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
          {/* Limit to 12 projects for best performance on Home Page */}
          {PROJECTS.slice(0, 12).map((project, index) => {
            // Calculate base position
            const displayCount = 12;
            const basePos = index * (isMobile ? cardSpacing * 1.5 : cardSpacing);
            const scrollWidth = displayCount * (isMobile ? cardSpacing * 1.5 : cardSpacing);

            // Current position relative to the continuous scroll
            const itemX = useTransform(springX, (latestX) => {
              let pos = (basePos + latestX) % scrollWidth;
              if (pos > scrollWidth / 2) pos -= scrollWidth;
              if (pos < -scrollWidth / 2) pos += scrollWidth;
              return pos;
            });

            // Simplified mapping for better performance
            const rotateY = useTransform(itemX, [-400, 0, 400], [isMobile ? 35 : 55, 0, isMobile ? -35 : -55]);
            const scale = useTransform(itemX, [-400, 0, 400], [0.6, 1, 0.6]);
            const opacity = useTransform(itemX, [-600, -400, 0, 400, 600], [0, 0.8, 1, 0.8, 0]);
            const zIndex = useTransform(itemX, [-201, 0, 201], [10, 100, 10]);
            const z = useTransform(itemX, [-400, 0, 400], [-300, 0, -300]);

            return (
              <motion.div
                key={project.id}
                style={{
                  x: itemX,
                  rotateY,
                  scale,
                  opacity,
                  zIndex,
                  z,
                  transformStyle: "preserve-3d",
                  width: "clamp(200px, 20vw, 300px)",
                  aspectRatio: "9/16",
                  borderRadius: "2.5rem",
                  position: "absolute",
                  overflow: "hidden",
                  willChange: "transform, opacity",
                }}
                className="pointer-events-none shadow-2xl"
              >
                <Link
                  href={`/projects#project-${project.id}`}
                  className="w-full h-full flex flex-col group cursor-pointer pointer-events-auto bg-white border border-black/5"
                >
                  <div className="flex-1 relative bg-white overflow-hidden p-6 flex items-center justify-center">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-8 bg-stone-50 border-t border-black/5 relative">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 mb-3">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold text-black tracking-tight leading-tight min-h-[3rem] line-clamp-2">
                      {project.title.split("-")[0].trim()}
                    </h3>
                    <div className="mt-6 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center">
                        <ArrowUpRight size={16} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-black">Explore Project</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ABSOLUTE NAVIGATION CONTROLS */}
      <div className="absolute bottom-8 right-6 md:right-12 flex flex-col items-end gap-5 z-[999]">
        {/* Navigation Arrows */}
        <div className="flex gap-3">
          <button
            onClick={() => x.set(x.get() + cardSpacing)}
            className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all active:scale-90 bg-white/80 backdrop-blur-sm shadow-xl"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => x.set(x.get() - cardSpacing)}
            className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all active:scale-90 bg-white/80 backdrop-blur-sm shadow-xl"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <Link href="/projects" className="flex items-center gap-4 text-black font-bold hover:text-blue-600 transition-colors group/viewall">
          <span className="text-sm uppercase tracking-[0.2em] relative">
            View All Projects
            <span className="absolute -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover/viewall:w-full" />
          </span>
          <div className="w-12 h-12 rounded-full border-2 border-black/10 flex items-center justify-center group-hover/viewall:bg-blue-600 group-hover/viewall:border-blue-600 transition-all duration-300">
            <ArrowUpRight size={20} className="transition-transform group-hover/viewall:translate-x-0.5 group-hover/viewall:-translate-y-0.5 group-hover/viewall:text-white" />
          </div>
        </Link>
      </div>

    </section>
  );
};

export default Projects;