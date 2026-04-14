"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const PHONE = "+91 93840 23450";
const WA_URL = "https://wa.me/919384023450";

const contactItems = [
  {
    id: "location",
    Icon: MapPin,
    label: "Location",
    value: "Hopes College, Coimbatore, Tamil Nadu",
    href: undefined,
    color: "text-brand-400",
    bg: "bg-brand-700/20 border-brand-600/30",
  },
  {
    id: "phone",
    Icon: Phone,
    label: "Call Us",
    value: PHONE,
    href: `tel:+919384023450`,
    color: "text-accent-400",
    bg: "bg-accent-500/10 border-accent-500/20",
  },
  {
    id: "whatsapp",
    Icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us on WhatsApp",
    href: WA_URL,
    color: "text-[#25D366]",
    bg: "bg-[#25D366]/10 border-[#25D366]/20",
  },
];

const interests = [
  "Beginner English Course",
  "Intermediate English Course",
  "Advanced English Course",
  "Free Demo Session",
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-pad px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface-800/30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-600/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left — info */}
        <AnimatedSection direction="left" className="flex flex-col gap-8">
          <div>
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full glass border border-brand-500/30 text-brand-400 text-xs font-display font-bold tracking-widest uppercase mb-6">
              Get In Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-ink-primary mb-4">
              Let&apos;s Get <span className="gradient-text">Started</span>
            </h2>
            <p className="text-ink-secondary text-lg leading-relaxed">
              Fill out the form and I&apos;ll get back to you within 24 hours to
              schedule your demo class or answer any questions.
            </p>
          </div>

          {/* Contact items */}
          <div className="flex flex-col gap-4">
            {contactItems.map(({ id, Icon, label, value, href, color, bg }) => (
              <div
                key={id}
                id={`contact-${id}`}
                className={`flex items-center gap-5 p-5 rounded-2xl glass border card-hover-glow ${bg}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${bg}`}>
                  <Icon className={`w-6 h-6 ${color}`} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-display font-bold text-ink-primary text-sm">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("https") ? "_blank" : undefined}
                      rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                      className={`font-semibold text-base ${color} hover:opacity-80 transition-opacity`}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-ink-secondary text-sm mt-0.5">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Right — form */}
        <AnimatedSection direction="right" delay={0.15}>
          <motion.div
            className="glass border border-white/10 rounded-4xl p-6 md:p-8 lg:p-10 shadow-card"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-4 py-16 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-brand-600/20 border border-brand-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-brand-400" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink-primary">Request Received!</h3>
                <p className="text-ink-secondary max-w-xs">
                  We&apos;ll reach out within 24 hours to schedule your free demo class.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-brand-400 font-semibold text-sm hover:text-brand-300 transition-colors"
                >
                  Submit another request →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="contact-form">
                <h3 className="font-display text-2xl font-bold text-ink-primary mb-2">
                  Book Your Free Session
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="font-display text-sm font-bold text-ink-secondary">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full bg-surface-700/60 border border-white/8 focus:border-brand-500 rounded-2xl px-5 py-4 text-ink-primary placeholder:text-ink-muted outline-none transition-all duration-300 focus:bg-surface-700/80 focus:shadow-glow-sm font-body text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-phone" className="font-display text-sm font-bold text-ink-secondary">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="Your Phone Number"
                    className="w-full bg-surface-700/60 border border-white/8 focus:border-brand-500 rounded-2xl px-5 py-4 text-ink-primary placeholder:text-ink-muted outline-none transition-all duration-300 focus:bg-surface-700/80 focus:shadow-glow-sm font-body text-sm"
                  />
                </div>

                {/* Interest */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-interest" className="font-display text-sm font-bold text-ink-secondary">
                    Your Requirement
                  </label>
                  <select
                    id="contact-interest"
                    className="w-full bg-surface-700/60 border border-white/8 focus:border-brand-500 rounded-2xl px-5 py-4 text-ink-primary outline-none transition-all duration-300 focus:bg-surface-700/80 focus:shadow-glow-sm font-body text-sm appearance-none cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-surface-800">
                      Select your interest
                    </option>
                    {interests.map((opt) => (
                      <option key={opt} value={opt} className="bg-surface-800">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit */}
                <motion.button
                  id="contact-submit"
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 bg-brand-600 hover:bg-brand-500 text-white font-display font-bold text-base rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 shadow-glow-sm hover:shadow-glow-md mt-2"
                >
                  <Send className="w-5 h-5" />
                  Submit Request
                </motion.button>
              </form>
            )}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
