import { Briefcase } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { experience } from "@/lib/data";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="02 · Experience"
          title="Where the theory met production data"
          description="Two internships, two very different problems — predictive analytics and fraud detection — both requiring the same discipline: clean the data before you trust the model."
        />

        <div className="relative border-l border-line pl-8">
          {experience.map((job, idx) => (
            <Reveal key={job.role} delay={idx * 0.12} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[2.32rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-aurora-cyan bg-void">
                <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
              </span>

              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} className="text-aurora-cyan" />
                    <h3 className="font-display text-lg font-semibold text-text">{job.role}</h3>
                  </div>
                  <span className="font-mono text-xs text-text-faint">{job.period}</span>
                </div>
                <p className="mt-1 text-sm text-text-muted">
                  {job.org} · {job.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm leading-relaxed text-text-muted">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-aurora-violet" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
