import { FileText, Award } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { research } from "@/lib/data";

export default function Research() {
  return (
    <section id="research" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="05 · Research" title="Published research" />

        <Reveal>
          <div className="glass flex flex-col gap-6 rounded-2xl p-8 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-aurora-violet/15">
              <FileText size={22} className="text-aurora-violet" />
            </div>
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-aurora-cyan/15 px-2.5 py-1 font-mono text-[11px] text-aurora-cyan">
                  <Award size={11} /> {research.status}
                </span>
                <span className="font-mono text-[11px] text-text-faint">{research.year}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-text">{research.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{research.venue}</p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{research.summary}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
