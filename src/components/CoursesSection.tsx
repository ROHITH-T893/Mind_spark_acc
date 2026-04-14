"use client";

import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, TrendingUp, BrainCircuit } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const courses = [
  {
    id: "beginner",
    icon: GraduationCap,
    title: "Beginner Level",
    description:
      "Build your foundation with basic grammar, essential vocabulary, and simple daily conversation skills.",
    features: ["Sentence Formation", "Daily Use Phrases", "Confidence Building"],
    cta: "Get Started",
    featured: false,
  },
  {
    id: "intermediate",
    icon: TrendingUp,
    title: "Intermediate",
    description:
      "Transition from structured sentences to fluid conversations. Focus on fluency and nuanced communication.",
    features: ["Advanced Grammar", "Group Discussions", "Storytelling Skills"],
    cta: "Most Popular ★",
    featured: true,
  },
  {
    id: "advanced",
    icon: BrainCircuit,
    title: "Advanced Level",
    description:
      "Master professional communication, public speaking, and sophisticated linguistic techniques.",
    features: ["Interview Preparation", "Presentation Mastery", "Idiomatic English"],
    cta: "Level Up",
    featured: false,
  },
];

export default function CoursesSection() {
  return (
    <section id="courses" className="section-pad px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-surface-800/30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-600/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-600/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase mb-6">
            Learning Tracks
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-4">
            Our <span className="gradient-text">Learning Tracks</span>
          </h2>
          <p className="text-ink-secondary text-lg max-w-xl mx-auto">
            Structured for growth, no matter where you start.
          </p>
        </AnimatedSection>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {courses.map((course, i) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                id={`course-card-${course.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`relative rounded-4xl p-6 md:p-8 flex flex-col border transition-all duration-400 ${
                  course.featured
                    ? "bg-gradient-to-br from-brand-700 to-brand-900 border-brand-500/50 shadow-glow-md scale-[1.03] z-10"
                    : "glass border-white/8 shadow-card hover:border-brand-500/30 hover:shadow-card-hover"
                }`}
              >
                {course.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-accent-500 to-accent-400 text-surface-900 text-xs font-display font-black px-4 py-1 rounded-full tracking-wider uppercase shadow">
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                    course.featured
                      ? "bg-white/15"
                      : "bg-brand-700/20 border border-brand-600/30"
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${course.featured ? "text-white" : "text-brand-400"}`}
                    strokeWidth={1.8}
                  />
                </div>

                <h3
                  className={`font-display text-2xl font-bold mb-3 ${
                    course.featured ? "text-white" : "text-ink-primary"
                  }`}
                >
                  {course.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-8 flex-1 ${
                    course.featured ? "text-white/70" : "text-ink-secondary"
                  }`}
                >
                  {course.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {course.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <CheckCircle2
                        className={`w-4 h-4 flex-shrink-0 ${
                          course.featured ? "text-accent-400" : "text-brand-400"
                        }`}
                        strokeWidth={2}
                      />
                      <span
                        className={`text-sm font-medium ${
                          course.featured ? "text-white/90" : "text-ink-secondary"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  id={`course-cta-${course.id}`}
                  className={`w-full py-3 rounded-full font-display font-bold text-sm text-center transition-all duration-300 ${
                    course.featured
                      ? "bg-white text-brand-700 hover:bg-white/90 shadow-lg"
                      : "glass border border-brand-500/40 text-brand-400 hover:bg-brand-600 hover:text-white hover:border-brand-600"
                  }`}
                >
                  {course.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
