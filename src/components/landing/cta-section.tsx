"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#D9EAFD]/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* CTA Card */}
          <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] p-8 md:p-16 text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B82F6]/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#6366F1]/20 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Transform Your
                <br />
                AI Coding Workflow?
              </h2>
              <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto mb-10">
                Join thousands of developers who are already generating better project specs. Free forever, open source, and ready to use.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white hover:bg-[#F8FAFC] text-[#0F172A] px-8 py-6 text-lg font-medium shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl"
                  asChild
                >
                  <Link href="#demo">
                    Try Demo Now
                    <svg
                      className="ml-2 w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#334155] bg-transparent hover:bg-[#1E293B] text-white px-8 py-6 text-lg font-medium rounded-xl"
                  asChild
                >
                  <Link href="/signup">
                    Create Free Account
                  </Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-[#64748B]">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#22C55E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#22C55E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  100% Open Source
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#22C55E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Free Forever
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
