"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    stage: "INGEST",
    title: "Connect your existing cameras",
    copy: "Point VisionForge at any RTSP or ONVIF feed. No new hardware, no rewiring — most sites are streaming within an hour.",
  },
  {
    stage: "DETECT",
    title: "Models run at the edge",
    copy: "Our detection stack runs on-site on a compact edge unit, so footage never has to leave the building to get analyzed.",
  },
  {
    stage: "REASON",
    title: "Events get context, not just labels",
    copy: "A missing helmet only matters near machinery. VisionForge correlates zone, time, and role before it decides something is worth flagging.",
  },
  {
    stage: "ALERT",
    title: "The right person hears about it in seconds",
    copy: "Alerts route to Slack, SMS, or your existing incident system, with the clip and confidence score attached.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad py-28 bg-base-800/30 border-y border-base-700">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">02 — Pipeline</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-ink-100 tracking-tight">
            From raw footage to a decision, in four stages.
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-highlight border border-highlight/30 bg-highlight/10 px-2 py-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs tracking-wider text-ink-600 uppercase">
                  {step.stage}
                </span>
              </div>
              <h3 className="font-display font-medium text-ink-100 mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                {step.copy}
              </p>
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-3 -right-3 w-6 h-px bg-base-600" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
