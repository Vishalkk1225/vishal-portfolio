"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin, Linkedin, Github, Download, Send, CheckCircle2 } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { profile } from "@/lib/data";

type FormValues = { name: string; email: string; message: string };

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();
  const [sent, setSent] = useState(false);

  const onSubmit = async (data: FormValues) => {
    const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    reset();
  };

  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="11 · Contact"
          title="Let's talk about the role"
          description="Open to Data Analyst, Business Analyst, and ML Engineer roles — reach out directly or use the form."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="space-y-4">
            <ContactRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactRow icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
            <ContactRow icon={MapPin} label="Location" value={profile.location} />
            <ContactRow icon={Linkedin} label="LinkedIn" value="in/vishalkk1225" href={profile.linkedin} external />
            <ContactRow icon={Github} label="GitHub" value="Vishalkk1225" href={profile.github} external />
            <a
              href={profile.resume}
              download
              className="flex items-center justify-center gap-2 rounded-full bg-aurora-violet px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
            >
              <Download size={15} /> Download Resume
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit(onSubmit)} className="glass space-y-4 rounded-2xl p-6">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-text-muted">Name</label>
                <input
                  id="name"
                  {...register("name", { required: "Please enter your name." })}
                  className="w-full rounded-xl border border-line bg-white/5 px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none"
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-xs text-aurora-pink">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-text-muted">Email</label>
                <input
                  id="email"
                  type="email"
                  {...register("email", {
                    required: "Please enter your email.",
                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email." },
                  })}
                  className="w-full rounded-xl border border-line bg-white/5 px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none"
                  placeholder="you@company.com"
                />
                {errors.email && <p className="mt-1 text-xs text-aurora-pink">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-text-muted">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  {...register("message", { required: "Add a short message." })}
                  className="w-full resize-none rounded-xl border border-line bg-white/5 px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none"
                  placeholder="Tell me about the role…"
                />
                {errors.message && <p className="mt-1 text-xs text-aurora-pink">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-aurora-violet px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={15} /> Opened in your mail app
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:text-aurora-cyan">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-aurora-violet/15">
        <Icon size={16} className="text-aurora-violet" />
      </div>
      <div>
        <p className="text-xs text-text-faint">{label}</p>
        <p className="text-sm font-medium text-text">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      {content}
    </a>
  );
}
