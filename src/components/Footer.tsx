"use client";

import { Zap, MapPin, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "About the Trainer",  href: "#about" },
  { label: "Available Courses",  href: "#courses" },
  { label: "Class Timings",      href: "#timings" },
  { label: "Why MindSpark",      href: "#why-us" },
  { label: "Book Demo",          href: "#contact" },
];

const contactInfo = [
  { Icon: MapPin,        text: "Hopes College, Coimbatore" },
  { Icon: Phone,         text: "+91 93840 23450",  href: "tel:+919384023450" },
  { Icon: MessageCircle, text: "Chat on WhatsApp",  href: "https://wa.me/919384023450" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-800/50 border-t border-white/5 pt-16 pb-8 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 group w-fit" id="footer-logo">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-sm">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-ink-primary">
                Mind<span className="text-brand-400">Spark</span>
              </span>
            </a>
            <p className="text-ink-muted text-sm max-w-xs leading-relaxed">
              Empowering individuals through practical language training and
              confident communication strategies in Coimbatore.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h5 className="font-display font-bold text-xs text-ink-muted uppercase tracking-widest mb-6">
              Navigation
            </h5>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink-secondary hover:text-brand-400 animated-link transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-display font-bold text-xs text-ink-muted uppercase tracking-widest mb-6">
              Contact
            </h5>
            <ul className="flex flex-col gap-4">
              {contactInfo.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-brand-500 flex-shrink-0" strokeWidth={1.8} />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("https") ? "_blank" : undefined}
                      rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                      className="text-sm text-ink-secondary hover:text-brand-400 transition-colors"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm text-ink-secondary">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ink-muted">
          <p>© 2025 MindSpark Spoken English. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-400 transition-colors animated-link">Privacy Policy</a>
            <a href="#" className="hover:text-brand-400 transition-colors animated-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
