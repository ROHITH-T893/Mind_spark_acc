"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-pad px-6 lg:px-8 relative overflow-hidden">
      {/* Outer bg */}
      <div className="absolute inset-0 bg-surface-900 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden text-center px-4 py-16 md:px-8 md:py-20"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-cta-gradient" />
          {/* Glow orbs */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-300/10 rounded-full blur-3xl" />
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
            }}
          />

          {/* Content */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/15 border border-white/20 text-white text-xs font-display font-bold tracking-widest uppercase mb-8">
              <Sparkles className="w-3 h-3" />
              Limited Seats Available
            </div>

            <h2 className="font-display text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Experience the{" "}
              <span className="text-accent-300">MindSpark</span>{" "}
              Method
            </h2>

            <p className="text-white/75 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Not sure yet? Join a free demo session and see how we can transform
              your English communication skills in just one hour.
            </p>

            <a
              href="#contact"
              id="cta-section-claim"
              className="group inline-flex items-center gap-3 bg-white text-brand-700 font-display font-extrabold text-lg px-10 py-5 rounded-full hover:bg-white/90 transition-all duration-300 shadow-[0_8px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:shadow-[0_16px_60px_rgba(0,0,0,0.4)]"
            >
              Claim Your Free Demo Class
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <p className="text-white/50 text-sm mt-6">
              No credit card required &nbsp;·&nbsp; 100% free
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
