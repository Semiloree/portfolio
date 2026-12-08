"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiArrowRight } from "react-icons/fi";
import { SiDevdotto } from "react-icons/si";
import { FaMedium } from "react-icons/fa";
import SmoothLink from "./SmoothLink";
import SpinningBox from "./SpinningBox";
import { socialLinks } from "@/data/projects";

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  devto: SiDevdotto,
  medium: FaMedium,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 * i, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(108,99,255,0.18),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(108,99,255,0.12),transparent_50%)]"
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="pill mb-6 inline-block"
          >
            Available for new opportunities
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hey, I&apos;m Jesusemilore Ojo.
            <br />
            I build digital products.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg text-foreground/70"
          >
            Software Engineer, Web Developer &amp; UI/UX Designer. I build
            pixel-perfect, engaging, and accessible digital experiences.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <SmoothLink
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              View My Work <FiArrowRight />
            </SmoothLink>
            <SmoothLink
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-6 py-3 text-sm font-semibold transition-colors hover:border-accent"
            >
              Get In Touch
            </SmoothLink>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-5"
          >
            {socialLinks.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-xl text-foreground/60 transition-colors hover:text-accent"
                >
                  <Icon />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:block"
        >
          <SpinningBox />
        </motion.div>
      </div>
    </section>
  );
}
