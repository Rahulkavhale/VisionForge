"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="demo" className="section-pad py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-5xl overflow-hidden border border-base-600 bg-base-800/60 px-8 py-16 md:px-16 md:py-20 text-center"
      >
        <div className="absolute inset-0 bg-aurora opacity-70" />
        <div className="relative">
          <p className="eyebrow justify-center mb-5">Ready when you are</p>
          <h2 className="font-display font-semibold text-3xl md:text-[2.6rem] leading-tight text-ink-100 max-w-2xl mx-auto tracking-tight">
            See your own cameras run through VisionForge, this week.
          </h2>
          <p className="mt-5 text-ink-300 max-w-lg mx-auto leading-relaxed">
            Send us one feed. We'll show you what our models catch on your
            actual site — no procurement process required to find out.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href="#contact" className="btn-primary">
              Request a demo <ArrowRight size={16} />
            </a>
            <a href="#" className="btn-ghost">
              Download the brochure
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
