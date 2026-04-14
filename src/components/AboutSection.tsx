"use client";

import AnimatedSection from "./AnimatedSection";

export default function AboutSection() {
  return (
    <section id="about" className="section-pad px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-800/50 to-surface-900 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Image side */}
        <AnimatedSection direction="left" className="order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -inset-4 rounded-5xl bg-brand-700/20 blur-2xl" />
            <div className="relative rounded-4xl overflow-hidden border border-white/8 shadow-card aspect-[3/4] max-w-md">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUBHHq1JxJ2fWT9h5ciMXqyw5cL7KC2-p2RtFepEhIzYfT9RHRVNKfJgd4j_koaC1qXV4vVSXLiwzgOyy_dgGSK-WcGZvfp116JUr_ohYgoMuXqQrnqIaO6uKmjiW_6Iem-Wk74FcF8xMVUB_jAMFrc6w82kh9qLYWofso6bDOAhvKk175TjPQ2gP6YM2X299IB8RG4m8rJY6VYK9XJIR9Mv9u7Ch0ABMPadmqXUgid8XCaaY5mVH0ru0RRKJ2RW4AV3cZmeTtk9lT"
                alt="MindSpark trainer — professional and friendly English language expert"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-900/70 via-transparent to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute bottom-8 -right-4 lg:-right-8 glass border border-white/10 rounded-2xl px-6 py-4 shadow-card">
              <div className="font-display text-3xl font-black gradient-text">5+ Yrs</div>
              <div className="text-xs text-ink-muted font-semibold mt-0.5">Experience</div>
            </div>
          </div>
        </AnimatedSection>

        {/* Text side */}
        <AnimatedSection direction="right" delay={0.15} className="order-1 lg:order-2 flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 py-1 px-3 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase">
            About the Trainer
          </span>

          <h2 className="font-display text-4xl md:text-5xl font-black leading-tight">
            Practical, Friendly,{" "}
            <span className="gradient-text">Personalized.</span>
          </h2>

          <p className="text-ink-secondary text-lg leading-relaxed">
            Welcome to MindSpark. I believe that learning a language shouldn&apos;t
            feel like a chore. My approach as a solo trainer is built on creating
            a safe, encouraging space where you can make mistakes and grow.
          </p>

          <p className="text-ink-secondary text-lg leading-relaxed">
            No rigid textbooks or monotonous lectures. We focus on how people
            actually speak in the real world — whether it&apos;s for a job interview,
            a business meeting, or casual social gatherings.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            {[
              { value: "100%",   label: "Practical Focus",    desc: "Real-world scenarios only" },
              { value: "1-on-1", label: "Personal Attention", desc: "No one gets left behind" },
            ].map((s) => (
              <div
                key={s.label}
                className="glass border border-white/8 rounded-2xl p-5 card-hover-glow"
              >
                <div className="font-display text-3xl font-black gradient-text mb-1">{s.value}</div>
                <div className="font-display font-bold text-ink-primary text-sm">{s.label}</div>
                <div className="text-ink-muted text-xs mt-1">{s.desc}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
