import { Newspaper } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";

export default function BlogPlaceholder() {
  return (
    <section id="blog" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="14 · Writing" title="Notes, coming soon" />

        <Reveal>
          <div className="glass flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line p-12 text-center">
            <Newspaper size={22} className="text-text-faint" />
            <p className="max-w-sm text-sm text-text-muted">
              Write-ups on projects, model evaluation approaches, and lessons from internships will land here.
              Check back soon — or add a post to <code className="font-mono text-xs text-aurora-cyan">/src/app/blog</code> to publish one.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
