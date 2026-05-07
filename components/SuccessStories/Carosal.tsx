"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { projectsData } from "@/lib/projectsData";

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const projects = projectsData[0]?.projects || [];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  if (projects.length === 0) {
    return <div>No projects available</div>;
  }

  const visibleProjects = [
    projects[currentIndex],
    projects[(currentIndex + 1) % projects.length],
    projects[(currentIndex + 2) % projects.length],
  ];

  return (
    <section className="w-full bg-black text-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-2 h-2 bg-[#F5900D] rounded-full mx-auto mb-4" />
          <p className="uppercase text-xs tracking-widest mb-2 font-bold">
            Success Stories
          </p>
          <h2 className="text-4xl md:text-6xl font-black">
            Our Innovative Projects
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <Link
                  href={`/industries/metaverse-gaming/portfolio/${project.slug}`}
                >
                  <div className="aspect-square overflow-hidden rounded-xl mb-4 relative">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  </div>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-[#F5900D] text-sm font-bold">
                        Project {project.num}
                      </span>
                      <h4 className="text-2xl font-black group-hover:text-[#F5900D] transition-colors">
                        {project.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-white/70 text-sm line-clamp-2">
                    {project.content[0]?.text ||
                      "Innovative project showcasing cutting-edge technology"}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center">
            <button
              onClick={prevSlide}
              className="flex items-center gap-4 group text-lg font-bold cursor-pointer"
            >
              <div className="p-4 rounded-full border border-white/20 group-hover:bg-[#F5900D] group-hover:border-[#F5900D] transition-all">
                <ChevronLeft size={24} />
              </div>
              <span>Previous</span>
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex ? "bg-[#F5900D] w-8" : "bg-white/30"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center gap-4 group text-lg font-bold cursor-pointer"
            >
              <span>Next</span>
              <div className="p-4 rounded-full border border-white/20 group-hover:bg-[#F5900D] group-hover:border-[#F5900D] transition-all">
                <ChevronRight size={24} />
              </div>
            </button>
          </div>

          {/* Project Counter */}
          <div className="text-center mt-8">
            <p className="text-white/60">
              Showing projects {currentIndex + 1} - {currentIndex + 3} of{" "}
              {projects.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
