"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SmoothLink from "./SmoothLink";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-accent/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <SmoothLink href="#home" className="flex items-center gap-3">
          <Image
            src="/images/profile-pic.png"
            alt="Jesusemilore Ojo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-accent/40"
          />
          <span className="hidden text-sm font-semibold tracking-wide sm:inline">
            JESUSEMILORE OJO
          </span>
        </SmoothLink>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <SmoothLink
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wide text-foreground/80 transition-colors hover:text-accent"
            >
              {link.label}
            </SmoothLink>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle mobile />
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <span className="h-0.5 w-6 bg-foreground" />
            <span className="h-0.5 w-6 bg-foreground" />
            <span className="h-0.5 w-6 bg-foreground" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed inset-0 z-50 flex flex-col bg-background p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <Image
                src="/images/profile-pic.png"
                alt="Jesusemilore Ojo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-accent/40"
              />
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="text-3xl leading-none text-foreground"
              >
                &times;
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-8">
              {NAV_LINKS.map((link) => (
                <SmoothLink
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl font-semibold uppercase tracking-wide"
                >
                  {link.label}
                </SmoothLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
