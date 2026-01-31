"use client";

import { motion } from "motion/react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

const testimonials = [
  {
    quote:
      "Palt Init saved me hours of documentation work. I just described my SaaS idea and got complete specs that Claude understood perfectly.",
    name: "Sarah Chen",
    title: "Indie Developer",
  },
  {
    quote:
      "The generated rules.md file was a game-changer. My Cursor sessions became so much more productive with clear coding guidelines.",
    name: "Marcus Johnson",
    title: "Full-Stack Engineer",
  },
  {
    quote:
      "Finally, a tool that bridges the gap between my ideas and AI-generated code. The schema files are especially useful for database design.",
    name: "Elena Rodriguez",
    title: "Tech Lead at Startup",
  },
  {
    quote:
      "I use Palt Init for every new project now. It's become an essential part of my development workflow with GitHub Copilot.",
    name: "David Park",
    title: "Senior Developer",
  },
  {
    quote:
      "Open source and free? This is exactly what the dev community needed. The quality of generated specs rivals paid alternatives.",
    name: "Aisha Patel",
    title: "Open Source Contributor",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
            Loved by Developers
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Join thousands of developers who are already using Palt Init to supercharge their AI coding workflow.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="slow"
          />
        </motion.div>
      </div>
    </section>
  );
}
