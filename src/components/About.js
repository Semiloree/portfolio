"use client";

import { motion } from "framer-motion";
import SmoothLink from "./SmoothLink";
import { skills } from "@/data/projects";

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            About Me
          </h2>
          <div className="mt-3 h-1 w-14 rounded-full bg-accent" />
          <p className="mt-6 max-w-2xl text-foreground/70">
            Here you&apos;ll find more about me, what I do, and my current
            skills — mostly in programming and technology.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-semibold">Get to know me!</h3>
            <p className="mt-4 leading-relaxed text-foreground/70">
              I&apos;m a <strong>Software Engineer, Web Developer and UI/UX
              Designer</strong> with a passion for coding and building digital
              products end to end. I&apos;m proficient in C, HTML, CSS,
              JavaScript, Java and MySQL, with a keen interest in learning
              additional languages and frameworks.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              I&apos;m organized and dependable, comfortable managing multiple
              priorities, and driven to learn quickly and advance my skills.
              Whether it&apos;s a web app, a UI design, or a full product, I
              focus on clean, accessible, and reliable execution.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              I&apos;m open to <strong>job opportunities</strong> where I can
              contribute, learn and grow. If you have an opportunity that
              matches my skills and experience, don&apos;t hesitate to{" "}
              <SmoothLink href="#contact" className="font-semibold text-accent">
                get in touch
              </SmoothLink>
              .
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-semibold">My Skills</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 14, scale: 0.85 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.35, delay: 0.3 + i * 0.03 }}
                  className="pill"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <SmoothLink
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            Contact →
          </SmoothLink>
        </motion.div>
      </div>
    </section>
  );
}
