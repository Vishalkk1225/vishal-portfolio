"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Github, ExternalLink, Workflow, Target, Lightbulb, TrendingUp } from "lucide-react";
import type { Project } from "@/lib/data";

const GRADIENTS: Record<string, string> = {
  "Applied AI": "from-aurora-violet/40 to-aurora-cyan/10",
  "Financial ML": "from-aurora-cyan/40 to-aurora-violet/10",
  "Responsible AI": "from-aurora-pink/40 to-aurora-violet/10",
  "Healthcare AI": "from-aurora-amber/30 to-aurora-cyan/10",
  "Data Engineering": "from-aurora-violet/30 to-aurora-pink/10",
};

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const gradient = GRADIENTS[project.category] ?? "from-aurora-violet/30 to-aurora-cyan/10";

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className={`relative flex h-40 items-center justify-between bg-gradient-to-br ${gradient} px-6`}>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">{project.category}</p>
          <h3 className="mt-1 max-w-xs font-display text-lg font-semibold text-white">{project.title}</h3>
        </div>
        {project.metric && (
          <div className="hidden text-right sm:block">
            <p className="font-display text-3xl font-bold text-white">{project.metric.value}</p>
            <p className="font-mono text-[10px] uppercase text-white/70">{project.metric.label}</p>
          </div>
        )}
      </div>

      <div className="p-6">
        <p className="text-sm leading-relaxed text-text-muted">{project.oneLiner}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-text-muted">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="flex items-center gap-1.5 rounded-full bg-white/5 px-4 py-2 font-mono text-xs text-text hover:bg-white/10 transition-colors"
          >
            {open ? "Hide details" : "View details"}
            <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-text-muted hover:text-aurora-cyan transition-colors">
              <Github size={14} /> Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-text-muted hover:text-aurora-cyan transition-colors">
              <ExternalLink size={14} /> Live
            </a>
          )}
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 space-y-5 border-t border-line pt-5">
                <DetailBlock icon={Target} label="Problem" text={project.problem} />
                <DetailBlock icon={Lightbulb} label="Solution" text={project.solution} />

                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-text-faint">
                    <Workflow size={13} /> Workflow
                  </div>
                  <ol className="space-y-1.5">
                    {project.workflow.map((step, i) => (
                      <li key={step} className="flex gap-2 text-sm text-text-muted">
                        <span className="font-mono text-xs text-aurora-cyan">{String(i + 1).padStart(2, "0")}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-text-faint">Key Features</p>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((f) => (
                      <span key={f} className="rounded-full bg-white/5 px-3 py-1 text-xs text-text-muted">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <DetailBlock icon={Target} label="Challenges" text={project.challenges} />

                <div className="glass rounded-xl p-4">
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-aurora-cyan">
                    <TrendingUp size={13} /> Business Impact
                  </div>
                  <p className="text-sm text-text-muted">{project.results}</p>
                  <p className="mt-1 text-sm text-text">{project.impact}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DetailBlock({ icon: Icon, label, text }: { icon: React.ElementType; label: string; text: string }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-text-faint">
        <Icon size={13} /> {label}
      </div>
      <p className="text-sm leading-relaxed text-text-muted">{text}</p>
    </div>
  );
}
