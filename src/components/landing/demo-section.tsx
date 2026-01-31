"use client";

import { motion } from "motion/react";
import { Generator } from "@/components/generator";

export function DemoSection() {
  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-[#F8FAFC] to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#D9EAFD] text-[#3B82F6] text-sm font-medium mb-4">
            Live Demo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
            Try It Right Now
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            No signup required. Describe your project and see the magic happen. 
            <span className="text-[#3B82F6] font-medium"> Sign up to save your specs and use your own API keys.</span>
          </p>
        </motion.div>

        {/* Generator Component */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <div className="relative">
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D9EAFD]/50 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#BCCCDC]/40 rounded-full blur-2xl" />
            
            {/* Generator */}
            <div className="relative bg-white rounded-3xl border border-[#E2E8F0] shadow-xl shadow-[#0F172A]/5 p-6 md:p-8">
              <Generator />
            </div>
          </div>
        </motion.div>

        {/* Sign Up Prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-[#64748B] mb-4">
            Want to save your generated specs and access more features?
          </p>
          <a
            href="/signup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F172A] text-white font-medium hover:bg-[#1E293B] transition-colors shadow-lg shadow-[#0F172A]/20"
          >
            Create Free Account
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
