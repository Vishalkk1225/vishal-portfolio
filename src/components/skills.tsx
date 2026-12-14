"use client";

import { useState } from "react";
import { Code2, Brain, BarChart3, Library, Database, Wrench, Users } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { skillGroups } from "@/lib/data";

const ICONS: Record<string, React.ElementType> = {
  code: Code2,
  brain: Brain,
  chart: BarChart3,
  library: Library,
  database: Database,
  tool: Wrench,
  users: Users,
};

export default function Skills() {
  const [active, setActive] = useState<string>("All");
  const groupNames = ["All", ...skillGroups.map((g) => g.group)];
  const visible = active === "All" ? skillGroups : skillGroups.filter((g) => g.group === active);

  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="03 · Skills"
          title="The toolkit, organized by what it's for"
          description="Filter by category — or leave it on All to see the whole stack at once."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {groupNames.map((name) => (
            <button
              key={name}
              onClick={() => setActive(name)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                active === name
                  ? "bg-aurora-violet text-white"
                  : "glass text-text-muted hover:text-text"
              }`}
              aria-pressed={active === name}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((group, idx) => {
            const Icon = ICONS[group.icon] ?? Code2;
            return (
              <Reveal key={group.group} delay={idx * 0.06}>
                <div className="glass h-full rounded-2xl p-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-aurora-violet/15">
                      <Icon size={16} className="text-aurora-violet" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-text">{group.group}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line px-2.5 py-1 text-xs text-text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
