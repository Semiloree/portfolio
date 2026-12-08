"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { uiuxProjects, webAppProjects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Selected Projects
          </h2>
          <div className="mt-3 h-1 w-14 rounded-full bg-accent" />
          <p className="mt-6 max-w-2xl text-foreground/70">
            A mix of UI/UX design and full web applications I&apos;ve designed
            and built.
          </p>
        </motion.div>

        <div className="mt-16">
          <h3 className="text-lg font-semibold text-foreground/80">
            UI/UX Design
          </h3>
          <div className="mt-8 flex flex-col gap-20">
            {uiuxProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>

        <div className="mt-24">
          <h3 className="text-lg font-semibold text-foreground/80">
            Web Applications
          </h3>
          <div className="mt-8 flex flex-col gap-20">
            {webAppProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
