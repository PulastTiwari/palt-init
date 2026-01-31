"use client";

import { motion } from "motion/react";

const stats = [
  { value: "10K+", label: "Specs Generated" },
  { value: "4", label: "AI Tools Supported" },
  { value: "100%", label: "Free & Open Source" },
  { value: "5 min", label: "Avg. Time Saved" },
];

const logos = [
  { name: "Claude Code" },
  { name: "Cursor" },
  { name: "GitHub Copilot" },
  { name: "OpenAI Codex" },
];

export function SocialProofBar() {
  return (
    <section className="relative py-16 bg-white border-y border-[#E2E8F0]">
      <div className="container mx-auto px-4">
        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[#64748B]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-sm text-[#9AA6B2] mb-6 uppercase tracking-wider font-medium">
            Trusted by developers using
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {logos.map((logo, index) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-2 text-[#64748B] hover:text-[#0F172A] transition-colors"
              >
                <span className="text-lg font-medium">{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
