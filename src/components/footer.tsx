import { Mail, Linkedin, Github, Terminal } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="section-inner border-t border-line py-10">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold text-text">
          <Terminal size={15} className="text-aurora-cyan" />
          vishal<span className="text-aurora-cyan">.kk</span>
        </a>

        <p className="text-center text-xs text-text-faint">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-text-muted hover:text-aurora-cyan">
            <Mail size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-text-muted hover:text-aurora-cyan">
            <Linkedin size={16} />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-text-muted hover:text-aurora-cyan">
            <Github size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
