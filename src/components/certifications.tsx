import { BadgeCheck } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="08 · Certifications"
          title="Continuous learning, on the record"
          description="New certifications get appended to this list — the layout is built to grow."
        />

        <div className="grid gap-5 sm:grid-cols-3">
          {certifications.map((c, idx) => (
            <Reveal key={c.name} delay={idx * 0.08}>
              <div className="glass group h-full rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <BadgeCheck size={20} className="mb-3 text-aurora-cyan" />
                <h3 className="font-display text-sm font-semibold leading-snug text-text">{c.name}</h3>
                <p className="mt-2 text-xs text-text-muted">{c.issuer}</p>
                <p className="font-mono text-[11px] text-text-faint">{c.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
