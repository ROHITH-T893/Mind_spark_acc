"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    id: "t1",
    name: "Priya Ramesh",
    role: "Software Engineer, Coimbatore",
    initials: "PR",
    rating: 5,
    text: "MindSpark completely transformed how I speak in meetings. Within 3 months I went from being nervous to confidently presenting to international clients. The personalized approach is truly unique.",
    color: "from-brand-600 to-brand-800",
  },
  {
    id: "t2",
    name: "Arjun Krishnamurthy",
    role: "Final Year Student, PSG College",
    initials: "AK",
    rating: 5,
    text: "I was terrified of interviews. After the Advanced course at MindSpark, I cracked my placement interview at TCS on the first try. The mock interview sessions were gold!",
    color: "from-accent-500 to-accent-700",
  },
  {
    id: "t3",
    name: "Meena Sundaram",
    role: "Homemaker & Entrepreneur",
    initials: "MS",
    rating: 5,
    text: "The flexible evening batches let me learn without disrupting my family schedule. The trainer makes every session so comfortable and encouraging. Highly recommend MindSpark!",
    color: "from-surface-400 to-surface-600",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-pad px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-800/40 to-surface-900 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-700/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase mb-6">
            Student Stories
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-4">
            What Our <span className="gradient-text">Students Say</span>
          </h2>
          <p className="text-ink-secondary text-lg max-w-xl mx-auto">
            Real results from real people who trusted MindSpark.
          </p>
        </AnimatedSection>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              id={`testimonial-${t.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="glass border border-white/8 rounded-4xl p-6 md:p-8 flex flex-col gap-5 hover:border-brand-500/30 hover:shadow-card-hover transition-all duration-400"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-brand-500/40" strokeWidth={1.5} />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star
                    key={si}
                    className="w-4 h-4 text-accent-400 fill-accent-400"
                    strokeWidth={0}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-ink-secondary leading-relaxed text-[15px] flex-1 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-display font-bold text-sm text-white shadow-glow-sm`}>
                  {t.initials}
                </div>
                <div>
                  <div className="font-display font-bold text-ink-primary text-sm">{t.name}</div>
                  <div className="text-ink-muted text-xs mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA hint */}
        <AnimatedSection delay={0.3} className="text-center mt-12">
          <p className="text-ink-muted text-sm">
            Join <span className="text-brand-400 font-bold">500+ happy students</span> who transformed their English at MindSpark.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
