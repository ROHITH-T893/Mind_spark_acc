"use client";

import { motion } from "framer-motion";
import { Users, UserCheck, MessageSquare, ShieldCheck } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    id: "small-batches",
    Icon: Users,
    title: "Small Batches",
    desc: "Maximum 5–8 students per batch for maximum interactivity and focused learning.",
  },
  {
    id: "personal-attention",
    Icon: UserCheck,
    title: "Personal Attention",
    desc: "Tailored feedback based on your individual weak spots and learning pace.",
  },
  {
    id: "real-world",
    Icon: MessageSquare,
    title: "Real-world Focus",
    desc: "Practical scenarios instead of rigid grammar rules — how people actually speak.",
  },
  {
    id: "professional",
    Icon: ShieldCheck,
    title: "Professional Suitability",
    desc: "Ideal for corporate interview prep, campus placements, and student growth.",
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="section-pad px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-600/20 to-transparent" />
      <div className="absolute inset-0 bg-surface-800/20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase mb-6">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-4">
            Why <span className="gradient-text">MindSpark?</span>
          </h2>
          <p className="text-ink-secondary text-lg max-w-xl mx-auto">
            Beyond just teaching words, we build communication.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.Icon;
            return (
              <motion.div
                key={f.id}
                id={`why-card-${f.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group glass border border-white/8 rounded-3xl p-6 lg:p-8 text-center flex flex-col items-center gap-4 hover:border-brand-500/40 hover:bg-brand-700/10 hover:shadow-glow-sm transition-all duration-400 cursor-default"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-700/20 border border-brand-600/30 flex items-center justify-center group-hover:bg-brand-600/30 group-hover:border-brand-500/50 transition-all duration-400">
                  <Icon className="w-8 h-8 text-brand-400 group-hover:text-brand-300 transition-colors" strokeWidth={1.6} />
                </div>
                <h4 className="font-display font-bold text-lg text-ink-primary group-hover:text-white transition-colors">
                  {f.title}
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed group-hover:text-ink-primary/80 transition-colors">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
