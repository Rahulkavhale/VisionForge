"use client";

import { motion } from "framer-motion";
import {
  Flame,
  HardHat,
  Users,
  ScanLine,
  Car,
  Warehouse,
  Stethoscope,
  Construction,
} from "lucide-react";

const SOLUTIONS = [
  {
    icon: Flame,
    title: "Fire & smoke detection",
    copy: "Flags combustion signatures from live feeds in under a second — faster than heat-activated sensors, and works outdoors.",
    metric: "0.8s to alert",
  },
  {
    icon: HardHat,
    title: "PPE compliance",
    copy: "Confirms helmets, vests, and harnesses per zone, and logs every gap for your safety officer automatically.",
    metric: "6 PPE classes",
  },
  {
    icon: Users,
    title: "Crowd & occupancy",
    copy: "Counts people per zone in real time and triggers alerts when density crosses a threshold you set.",
    metric: "±2% count error",
  },
  {
    icon: ScanLine,
    title: "Intrusion detection",
    copy: "Draws virtual perimeters around restricted areas and tells the difference between staff, visitors, and vehicles.",
    metric: "12 zones / cam",
  },
  {
    icon: Car,
    title: "Vehicle & plate recognition",
    copy: "Reads plates across weather and lighting conditions, matching entries against your access list instantly.",
    metric: "96%+ plate read",
  },
  {
    icon: Warehouse,
    title: "Warehouse intelligence",
    copy: "Tracks forklift paths, pallet placement, and near-miss events across the whole floor, not just one aisle.",
    metric: "Whole-floor coverage",
  },
  {
    icon: Construction,
    title: "Construction monitoring",
    copy: "Watches site progress and safety posture across shifts, with a daily digest instead of hours of footage.",
    metric: "Daily digest",
  },
  {
    icon: Stethoscope,
    title: "Medical & facility AI",
    copy: "Monitors patient movement and fall risk in care settings without a single wearable device.",
    metric: "Fall detection",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="section-pad py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">01 — Solutions</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-ink-100 tracking-tight">
            One model family. Every camera you already own.
          </h2>
          <p className="mt-4 text-ink-300 leading-relaxed">
            VisionForge AI ships as a set of purpose-built detection modules.
            Turn on the ones your site needs, point them at existing RTSP
            feeds, and get structured alerts instead of raw video.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-base-700">
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="group bg-base-900 p-6 hover:bg-base-800 transition-colors duration-300"
            >
              <s.icon
                className="text-accent-soft mb-5 group-hover:text-highlight transition-colors"
                size={22}
                strokeWidth={1.75}
              />
              <h3 className="font-display font-medium text-ink-100 text-base mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed mb-4">
                {s.copy}
              </p>
              <span className="label-chip">{s.metric}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
