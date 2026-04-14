"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Sparkles } from "lucide-react";

const WA_URL = "https://wa.me/919384023450";

export default function HeroSection() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-32 pb-16 lg:pt-36 lg:pb-24 px-6 lg:px-8 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob-animate absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-700/20 blur-[120px]" />
        <div className="blob-animate-delay absolute top-20 right-[-200px] w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-600/30 to-transparent" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span
              id="hero-badge"
              className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase mb-8"
            >
              <Sparkles className="w-3 h-3" />
              Coimbatore&apos;s Premier Language Studio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
          >
            Speak English{" "}
            <span className="shimmer-text">Confidently</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-ink-secondary max-w-xl leading-relaxed mb-10"
          >
            Practical training designed for real-life communication. Master the
            art of conversation with personalized guidance at Hopes College,
            Coimbatore.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a
              href="#contact"
              id="hero-cta-primary"
              className="group inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-display font-bold text-base px-8 py-4 rounded-full transition-all duration-300 shadow-glow-sm hover:shadow-glow-md hover:-translate-y-0.5"
            >
              Book Free Demo Class
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta-whatsapp"
              className="inline-flex items-center gap-2 glass border border-white/10 hover:border-brand-500/40 text-ink-primary font-display font-bold text-base px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/5"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Social proof strip */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-6 mt-12 pt-8 border-t border-white/5"
          >
            {[
              { value: "500+",   label: "Students Trained" },
              { value: "100%",   label: "Practical Focus" },
              { value: "1-on-1", label: "Personal Attention" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-ink-muted font-semibold mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — image card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative"
        >
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-4xl bg-gradient-to-br from-brand-600/30 to-brand-900/10 blur-2xl scale-105" />
          <div className="relative rounded-4xl overflow-hidden glass border border-white/10 shadow-card-hover aspect-[4/3]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCekLRDIkqNKeWkAF8VrAjTuNfztPpCXQzbZaBXsm5CF25WJw7KaKKK4UsdOgcORh3LDlnnFesx0SflRGAkQ5B1OVc2kQYl0AVBxRG-uUD9PqVrE1d8QAS754EDwZikvcejxC_BEqsBjKs7aDG6_Kei4CrTfXkBz38WKzRKwiDBdVkT61HI-lO1efvHXyjjgn8w_Qm9_iks11nrcQIjLJrBLIeNZ1RDn9DidFVTpwcwOyESga2bK19Wj5odoKUroHpML-ZsHCWgqjXe"
              alt="Students engaged in English conversation practice at MindSpark"
              className="w-full h-full object-cover"
            />
            {/* Image overlay for dark depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-900/60 via-transparent to-transparent" />
            {/* Floating badge on image */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-6 left-6 glass border border-white/15 rounded-2xl px-5 py-3"
            >
              <div className="text-xs text-ink-muted font-semibold mb-0.5">Next Batch Starting</div>
              <div className="font-display font-bold text-ink-primary text-sm">Enroll Now →</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-ink-muted font-semibold tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-brand-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}
