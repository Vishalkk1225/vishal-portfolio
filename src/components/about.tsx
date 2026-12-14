import Image from "next/image";
import { GraduationCap, MapPin, Languages } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="01 · About" title="The person behind the models" />

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal delay={0.1}>
            <div className="glass overflow-hidden rounded-2xl p-2">
              <Image
                src={profile.photo}
                alt={`${profile.name}, ${profile.titles[0]}`}
                width={480}
                height={560}
                className="h-full w-full rounded-xl object-cover"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg leading-relaxed text-text-muted">{profile.summary}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="glass rounded-xl p-4">
                <MapPin size={16} className="mb-2 text-aurora-cyan" />
                <p className="text-sm font-medium text-text">{profile.location}</p>
                <p className="text-xs text-text-muted">Based in</p>
              </div>
              <div className="glass rounded-xl p-4">
                <GraduationCap size={16} className="mb-2 text-aurora-cyan" />
                <p className="text-sm font-medium text-text">AI & Data Science</p>
                <p className="text-xs text-text-muted">B.Tech, 2022–2026</p>
              </div>
              <div className="glass rounded-xl p-4">
                <Languages size={16} className="mb-2 text-aurora-cyan" />
                <p className="text-sm font-medium text-text">Tamil, English</p>
                <p className="text-xs text-text-muted">Languages</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
