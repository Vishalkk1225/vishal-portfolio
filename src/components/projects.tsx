"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import ProjectCard from "./project-card";
import { projects } from "@/lib/data";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="04 · Projects"
          title="Five problems, five different data shapes"
          description="Each card expands into the full brief — problem, workflow, and the business impact, not just the tech stack."
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="glass flex items-center gap-2 rounded-full px-4 py-2.5 sm:max-w-xs">
            <Search size={15} className="text-text-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or stack…"
              className="w-full bg-transparent text-sm text-text placeholder:text-text-faint focus:outline-none"
              aria-label="Search projects"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  category === c ? "bg-aurora-violet text-white" : "glass text-text-muted hover:text-text"
                }`}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line py-16 text-center text-sm text-text-muted">
            No projects match &ldquo;{query}&rdquo;. Try a different term or reset the filter.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
