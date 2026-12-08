"use client";

import { useEffect, useState } from "react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SiDevdotto } from "react-icons/si";
import { FaMedium } from "react-icons/fa";
import { socialLinks } from "@/data/projects";

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  devto: SiDevdotto,
  medium: FaMedium,
};

export default function Footer() {
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-accent/10 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
        <div className="max-w-sm text-center sm:text-left">
          <h2 className="text-lg font-semibold">Ojo Jesusemilore</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/60">
            A Software Engineer passionate about designing, developing, and
            maintaining reliable software applications that solve real-world
            problems and drive the success of digital products.
          </p>
        </div>

        <div className="text-center sm:text-left">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
            Social
          </h3>
          <div className="mt-4 flex gap-4">
            {socialLinks.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-lg text-foreground/60 transition-colors hover:text-accent"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-foreground/40">
        &copy; {year ?? ""} Ojo Jesusemilore. All rights reserved.
      </p>
    </footer>
  );
}
