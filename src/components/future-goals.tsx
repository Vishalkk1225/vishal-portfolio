import { Compass } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { futureGoals } from "@/lib/data";

export default function FutureGoals() {
  return (
    <section id="goals" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="13 · What's next" title="Where this is headed" />

        <div className="grid gap-5 sm:grid-cols-3">
          {futureGoals.map((g, idx) => (
            <Reveal key={g.title} delay={idx * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <Compass size={18} className="mb-3 text-aurora-cyan" />
                <h3 className="font-display text-sm font-semibold text-text">{g.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{g.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
