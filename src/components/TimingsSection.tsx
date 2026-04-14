"use client";

import { Sun, Moon, Info } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const slots = [
  {
    id: "morning",
    Icon: Sun,
    label: "Morning Sessions",
    time: "7:00 AM — 11:00 AM",
    suitable: "Ideal for students & homemakers",
    color: "text-accent-400",
    bg: "bg-accent-500/10 border-accent-500/20",
  },
  {
    id: "evening",
    Icon: Moon,
    label: "Evening Sessions",
    time: "5:00 PM — 9:00 PM",
    suitable: "Perfect for working professionals",
    color: "text-brand-400",
    bg: "bg-brand-600/10 border-brand-500/20",
  },
];

export default function TimingsSection() {
  return (
    <section id="timings" className="section-pad px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-800/40 to-surface-900 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text + slots */}
        <AnimatedSection direction="left" className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 py-1 px-3 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase">
            Schedule
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black">
            Fits Your{" "}
            <span className="gradient-text">Schedule</span>
          </h2>
          <p className="text-ink-secondary text-lg leading-relaxed max-w-lg">
            We understand you&apos;re busy. That&apos;s why we offer multiple slots that
            cater to students, working professionals, and homemakers alike.
          </p>

          {/* Slot cards */}
          <div className="flex flex-col gap-4 mt-2">
            {slots.map(({ id, Icon, label, time, suitable, color, bg }) => (
              <div
                key={id}
                id={`timing-${id}`}
                className={`flex items-center gap-5 p-5 rounded-2xl border glass card-hover-glow ${bg}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
                  <Icon className={`w-6 h-6 ${color}`} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-display font-bold text-ink-primary text-base">{label}</p>
                  <p className="font-display font-black text-lg gradient-text">{time}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{suitable}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="flex items-center gap-2 text-sm text-brand-400 font-semibold italic">
            <Info className="w-4 h-4" />
            Flexible scheduling options available upon request.
          </div>
        </AnimatedSection>

        {/* Image */}
        <AnimatedSection direction="right" delay={0.15} className="relative">
          <div className="absolute -inset-6 rounded-5xl bg-brand-600/10 blur-3xl" />
          <div className="relative rounded-4xl overflow-hidden border border-white/8 shadow-card h-[420px]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCakdLL8c4tC4SksgsHVBJlFj99RGP4sZKfOKCkhWfScf0rjH69qTPFO4VXCkmLCZJ1GQ-CZNsYlE6R8R8icDmafW7LJ0Hh8ao3ACo2tmiK6WTJNnHT6926XM0S4wPkj3FOoP9zZpVzqyXQH50_6y9nYycrcYuLmiiIdLl9Dyjv7Nxpx3sW30h_5qjBl2HCq1p771ONxJulHXq7Pe89HZ5kw9Ijx2MrLI6Vj_14X0FDcrT5PAT-wzMmME--mS5hxjqhYB04-vmEm8F"
              alt="Flexible scheduling — organized planner and clock"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-900/60 via-transparent to-transparent" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
