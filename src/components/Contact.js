"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const initialErrors = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState(initialErrors);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function validate() {
    const next = { ...initialErrors };
    let valid = true;

    if (!form.name.trim()) {
      next.name = "Name cannot be empty.";
      valid = false;
    }
    if (!form.email.trim()) {
      next.email = "Email cannot be empty.";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      next.email = "Invalid email format.";
      valid = false;
    }
    if (!form.message.trim()) {
      next.message = "Message cannot be empty.";
      valid = false;
    }

    setErrors(next);
    return valid;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Contact
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-accent" />
          <p className="mt-6 text-foreground/70">
            Feel free to reach out by submitting the form below, and I&apos;ll
            get back to you as soon as possible.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-5"
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="mt-2 w-full rounded-lg border border-foreground/15 bg-transparent px-4 py-3 outline-none focus:border-accent"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="mt-2 w-full rounded-lg border border-foreground/15 bg-transparent px-4 py-3 outline-none focus:border-accent"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Enter your message"
              className="mt-2 w-full rounded-lg border border-foreground/15 bg-transparent px-4 py-3 outline-none focus:border-accent"
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-500">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Submit"}
            {status !== "sending" && <FiArrowRight />}
          </button>

          {status === "success" && (
            <p className="text-center text-sm text-green-500">
              Message sent successfully!
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm text-red-500">
              Failed to send the message. Please try again.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
