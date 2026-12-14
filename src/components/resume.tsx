"use client";

import { Download, FileText, Printer } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { profile } from "@/lib/data";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="10 · Resume"
          title="The one-page version"
          description="Same content as the site, condensed to what fits on paper — and what most ATS systems can actually parse."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="flex flex-col gap-4">
            <a
              href={profile.resume}
              download
              className="glass flex items-center gap-3 rounded-2xl p-5 transition-colors hover:text-aurora-cyan"
            >
              <Download size={18} className="text-aurora-cyan" />
              <div>
                <p className="text-sm font-medium text-text">Download Resume</p>
                <p className="text-xs text-text-muted">PDF · Full formatted version</p>
              </div>
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex items-center gap-3 rounded-2xl p-5 transition-colors hover:text-aurora-cyan"
            >
              <FileText size={18} className="text-aurora-cyan" />
              <div>
                <p className="text-sm font-medium text-text">Open ATS-Friendly Version</p>
                <p className="text-xs text-text-muted">Plain formatting, parses cleanly</p>
              </div>
            </a>
            <button
              onClick={() => {
                const win = window.open(profile.resume, "_blank");
                win?.addEventListener("load", () => win.print());
              }}
              className="glass flex items-center gap-3 rounded-2xl p-5 text-left transition-colors hover:text-aurora-cyan"
            >
              <Printer size={18} className="text-aurora-cyan" />
              <div>
                <p className="text-sm font-medium text-text">Printable Version</p>
                <p className="text-xs text-text-muted">Opens the PDF and triggers print</p>
              </div>
            </button>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass overflow-hidden rounded-2xl">
              <object
                data={`${profile.resume}#toolbar=0`}
                type="application/pdf"
                className="h-[520px] w-full"
                aria-label="Resume preview"
              >
                <div className="flex h-[520px] items-center justify-center p-6 text-center text-sm text-text-muted">
                  Preview isn&apos;t available in this browser —{" "}
                  <a href={profile.resume} className="ml-1 text-aurora-cyan underline">
                    open the PDF directly
                  </a>
                  .
                </div>
              </object>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
