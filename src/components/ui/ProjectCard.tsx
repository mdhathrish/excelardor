"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projectsData";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <Link href={`/projects/${project.id}`}>
      <motion.div
        id={`project-${project.id}`}
        layout
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
        className="group relative rounded-2xl overflow-hidden cursor-pointer
                   shadow-sm border border-black/5
                   hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-500
                   bg-white"
      >
        {/* Image Container */}
        <div className="relative w-full aspect-[4/3] overflow-hidden p-8 flex items-center justify-center">
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-6 pt-0 flex flex-col h-full">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] mb-1.5 text-black/40">
            {project.category}
          </p>
          <h3 className="text-lg font-bold leading-snug tracking-tight transition-colors mb-2 text-black group-hover:text-black">
            {project.title}
          </h3>
          
          <p className="text-xs leading-relaxed mb-4 line-clamp-2 text-black/50">
            {project.description}
          </p>

          {project.specs && (
             <div className="mb-5 grid grid-cols-2 gap-y-2 gap-x-4 text-[10px] text-black/70 font-medium bg-[#f9f9f9] p-3 rounded-lg border border-black/5">
                {project.specs.erectedHeight && <div><span className="text-black/40 uppercase tracking-widest text-[8px] block mb-0.5">Erected</span> {project.specs.erectedHeight}</div>}
                {project.specs.retractedHeight && <div><span className="text-black/40 uppercase tracking-widest text-[8px] block mb-0.5">Retracted</span> {project.specs.retractedHeight}</div>}
                {project.specs.headLoad && <div><span className="text-black/40 uppercase tracking-widest text-[8px] block mb-0.5">Head Load</span> {project.specs.headLoad}</div>}
                {project.specs.totalWeight && <div><span className="text-black/40 uppercase tracking-widest text-[8px] block mb-0.5">Total Weight</span> {project.specs.totalWeight}</div>}
             </div>
          )}

          <div className="mt-auto flex items-center gap-3 transition-all duration-300 text-black/30 group-hover:text-blue-600">
            <div className="w-7 h-7 rounded-full border flex items-center justify-center transition-all border-black/10 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600">
              <ArrowUpRight size={14} />
            </div>
            <span className="text-[9px] font-black uppercase tracking-[0.3em]">Explore</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProjectCard;
