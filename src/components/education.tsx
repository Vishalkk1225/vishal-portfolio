import { GraduationCap } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="06 · Education" title="Academic background" />

        <div className="grid gap-5 sm:grid-cols-3">
          {education.map((ed, idx) => (
            <Reveal key={ed.degree} delay={idx * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <GraduationCap size={18} className="mb-3 text-aurora-cyan" />
                <p className="font-mono text-[11px] text-text-faint">{ed.period}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-text">{ed.degree}</h3>
                <p className="mt-1 text-sm text-text-muted">{ed.institution}</p>
                <p className="text-xs text-text-faint">{ed.location}</p>
                <p className="mt-3 font-mono text-sm text-aurora-cyan">{ed.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
