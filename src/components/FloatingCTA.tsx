"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

const PHONE = "+919384023450";
const WA_URL = `https://wa.me/${PHONE.replace("+", "")}`;

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="glass px-4 py-2 rounded-xl text-sm font-display font-semibold text-ink-secondary shadow-card"
      >
        Need help? 👋
      </motion.div>

      {/* Call button */}
      <motion.a
        href={`tel:${PHONE}`}
        id="floating-call-btn"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-brand-600 flex items-center justify-center shadow-glow-sm hover:shadow-glow-md transition-all duration-300"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6 text-white" strokeWidth={2} />
      </motion.a>

      {/* WhatsApp button */}
      <motion.a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center wa-pulse shadow-[0_4px_20px_rgba(37,211,102,0.4)]"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" strokeWidth={2} />
      </motion.a>
    </div>
  );
}
