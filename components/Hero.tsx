"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import DetectionViewport from "./DetectionViewport";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 section-pad"
    >
      <div className="absolute inset-0 bg-aurora" />
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_20%,transparent_100%)]" />

      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            <span className="h-1.5 w-1.5 bg-success animate-blink" />
            System status: monitoring 214 live feeds
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display font-semibold tracking-tight text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-ink-100"
          >
            Engineering vision.
            <br />
            <span className="bg-gradient-to-r from-accent-soft via-highlight to-accent bg-clip-text text-transparent">
              Building intelligence.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg text-ink-300 max-w-xl leading-relaxed"
          >
            VisionForge AI turns ordinary security cameras into a live safety
            layer for industrial sites — spotting missing PPE, fire, and
            restricted-zone entries in under 20 milliseconds, before they
            become incidents.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#demo" className="btn-primary">
              Request a demo <ArrowRight size={16} />
            </a>
            <a href="#how-it-works" className="btn-ghost">
              <PlayCircle size={16} /> See it detect, live
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-14 grid grid-cols-3 gap-8 max-w-md"
          >
            {[
              ["18ms", "median inference"],
              ["99.3%", "detection precision"],
              ["24/7", "unattended operation"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display font-semibold text-2xl text-ink-100">
                  {value}
                </p>
                <p className="text-xs text-ink-500 mt-1 leading-snug">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <DetectionViewport />
        </motion.div>
      </div>
    </section>
  );
}
