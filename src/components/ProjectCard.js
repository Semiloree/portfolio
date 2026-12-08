"use client";

import { motion } from "framer-motion";
import ProjectSlider from "./ProjectSlider";

export default function ProjectCard({ project, reverse = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`grid grid-cols-1 items-center gap-8 md:grid-cols-2 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <ProjectSlider
  images={project.images}
  title={project.title}
  variant={project.category === "UI/UX Design" ? "phone" : "wide"}
/>

      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          {project.category}
        </span>
        <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-foreground/70">
          {project.description}
        </p>
        <div className="mt-6">
          <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/50">
            Languages or tools used
          </span>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span key={tool} className="pill">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
