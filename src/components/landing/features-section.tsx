"use client";

import { motion } from "motion/react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

const features = [
  {
    title: "AI-Powered Generation",
    description:
      "Leverage Google Gemini and Groq's LLaMA to generate comprehensive project specifications in seconds. Smart fallback ensures reliability.",
    header: (
      <div className="flex items-center justify-center h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-[#D9EAFD] to-[#BCCCDC]">
        <svg className="w-16 h-16 text-[#0F172A]/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>
    ),
    icon: (
      <svg className="w-5 h-5 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    className: "md:col-span-2",
  },
  {
    title: "4 Structured Files",
    description:
      "Generate requirements.md, rules.md, spec.md, and schema.md - everything your AI coding assistant needs.",
    header: (
      <div className="flex items-center justify-center h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-[#BCCCDC] to-[#9AA6B2]">
        <div className="flex gap-2">
          {["R", "L", "S", "D"].map((letter) => (
            <div key={letter} className="w-10 h-12 bg-white/80 rounded-lg flex items-center justify-center font-mono font-bold text-[#0F172A] shadow-sm">
              {letter}
            </div>
          ))}
        </div>
      </div>
    ),
    icon: (
      <svg className="w-5 h-5 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    className: "md:col-span-1",
  },
  {
    title: "8+ Project Templates",
    description:
      "Start with templates for SaaS, REST APIs, Mobile Apps, CLI Tools, Browser Extensions, and more.",
    header: (
      <div className="flex items-center justify-center h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-[#D9EAFD] to-[#F8FAFC]">
        <div className="grid grid-cols-4 gap-2">
          {["📱", "🌐", "⚙️", "🔧", "💻", "🎮", "🤖", "🛒"].map((emoji, i) => (
            <div key={i} className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-lg">
              {emoji}
            </div>
          ))}
        </div>
      </div>
    ),
    icon: (
      <svg className="w-5 h-5 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    className: "md:col-span-1",
  },
  {
    title: "Real-time Streaming",
    description:
      "Watch your specifications generate in real-time with streaming AI responses. No waiting, instant feedback.",
    header: (
      <div className="flex items-center justify-center h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-[#9AA6B2]/30 to-[#BCCCDC]">
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-[#0F172A]/60 rounded animate-pulse" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-12 bg-[#0F172A]/60 rounded animate-pulse" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-6 bg-[#0F172A]/60 rounded animate-pulse" style={{ animationDelay: "300ms" }} />
          <div className="w-2 h-10 bg-[#0F172A]/60 rounded animate-pulse" style={{ animationDelay: "450ms" }} />
          <div className="w-2 h-4 bg-[#0F172A]/60 rounded animate-pulse" style={{ animationDelay: "600ms" }} />
        </div>
      </div>
    ),
    icon: (
      <svg className="w-5 h-5 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    className: "md:col-span-1",
  },
  {
    title: "Export Anywhere",
    description:
      "Download individual files, copy to clipboard, or export everything as a ZIP. Ready for any workflow.",
    header: (
      <div className="flex items-center justify-center h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-[#F8FAFC] to-[#D9EAFD]">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          </div>
        </div>
      </div>
    ),
    icon: (
      <svg className="w-5 h-5 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
    className: "md:col-span-1",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#D9EAFD] text-[#3B82F6] text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
            Everything You Need for
            <br />
            <span className="text-gradient-blue">AI-Powered Development</span>
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Palt Init generates comprehensive project specifications that help AI assistants understand your vision and deliver better code.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <BentoGrid className="max-w-5xl mx-auto">
            {features.map((item, i) => (
              <BentoGridItem
                key={i}
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
                className={item.className}
              />
            ))}
          </BentoGrid>
        </motion.div>
      </div>
    </section>
  );
}
