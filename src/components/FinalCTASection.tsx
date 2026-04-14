"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function FinalCTASection() {
  return (
    <section className="section-pad px-6 lg:px-8 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-brand-700/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <AnimatedSection className="flex flex-col items-center gap-6">
          <h2 className="font-display text-4xl md:text-6xl font-black text-ink-primary leading-tight">
            Start Speaking English{" "}
            <span className="gradient-text">Confidently Today</span>
          </h2>
          <p className="text-xl text-ink-secondary max-w-xl leading-relaxed">
            Your journey to professional and social fluency begins with a single
            conversation.
          </p>
          <motion.a
            href="#contact"
            id="final-cta-btn"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-display font-extrabold text-lg px-10 py-5 rounded-full transition-all duration-300 shadow-glow-md hover:shadow-glow-lg mt-4"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}
