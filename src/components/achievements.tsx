import { Trophy } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="07 · Achievements" title="Milestones worth mentioning" />

        <div className="space-y-4">
          {achievements.map((a, idx) => (
            <Reveal key={a.title} delay={idx * 0.1}>
              <div className="glass flex items-start gap-4 rounded-2xl p-6">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-aurora-amber/15">
                  <Trophy size={17} className="text-aurora-amber" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-semibold text-text">{a.title}</h3>
                    <span className="font-mono text-[11px] text-text-faint">{a.year}</span>
                  </div>
                  <p className="mt-1 text-sm text-text-muted">{a.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
