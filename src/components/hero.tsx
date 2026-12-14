"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import InsightTerminal from "./insight-terminal";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="section relative flex min-h-screen items-center pt-28">
      <div className="section-inner grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5 flex items-center gap-2"
          >
            <MapPin size={13} /> {profile.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-text sm:text-5xl lg:text-6xl"
          >
            {profile.name}
            <span className="mt-2 block text-2xl font-medium text-text-muted sm:text-3xl">
              turns <span className="text-gradient">raw data</span> into decisions.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-aurora-violet px-6 py-3 font-body text-sm font-medium text-white transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-body text-sm font-medium text-text transition-colors hover:text-aurora-cyan"
            >
              Hire Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              { value: "2", label: "Internships" },
              { value: "5+", label: "ML Projects" },
              { value: "89%", label: "Best Model Accuracy" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-semibold text-text">{s.value}</p>
                <p className="text-xs text-text-muted">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <InsightTerminal />
        </motion.div>
      </div>
    </section>
  );
}
