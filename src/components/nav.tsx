"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Terminal } from "lucide-react";
import ThemeToggle from "./theme-toggle";
import CommandPalette from "./command-palette";
import { profile } from "@/lib/data";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="section-inner flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2.5 font-display text-sm font-semibold text-text">
          <Terminal size={16} className="text-aurora-cyan" aria-hidden="true" />
          vishal<span className="text-aurora-cyan">.kk</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <div className="glass mr-2 flex items-center gap-1 rounded-full px-1.5 py-1.5">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3 py-1.5 font-mono text-xs text-text-muted transition-colors hover:text-text"
              >
                {l.label}
              </a>
            ))}
          </div>
          <CommandPalette />
          <ThemeToggle />
          <Image
            src={profile.photo}
            alt={profile.name}
            width={36}
            height={36}
            className="ml-1 h-9 w-9 rounded-full border border-line object-cover"
          />
        </div>

        <button
          className="glass flex h-9 w-9 items-center justify-center rounded-full md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="glass mx-4 mb-4 rounded-2xl p-4 md:hidden">
          <div className="mb-3 flex items-center gap-3 border-b border-line pb-3">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="font-display text-sm font-semibold text-text">{profile.name}</p>
              <p className="text-xs text-text-muted">{profile.titles[0]}</p>
            </div>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </div>
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-2 font-mono text-sm text-text-muted hover:bg-white/5 hover:text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
