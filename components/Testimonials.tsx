"use client";

import { motion } from "framer-motion";

const QUOTES = [
  {
    quote:
      "We went from reviewing incident footage after the fact to getting a Slack alert before the near-miss even finished happening.",
    name: "Site Safety Director",
    org: "Regional logistics operator, 6 warehouses",
  },
  {
    quote:
      "Our old system needed a person watching forty screens. Now the system watches all forty and tells one person what actually matters.",
    name: "Head of Facilities",
    org: "Mid-size manufacturing plant",
  },
  {
    quote:
      "Install took an afternoon. The hard part was deciding which alerts we actually wanted — the detection itself just worked.",
    name: "Operations Manager",
    org: "Construction general contractor",
  },
];

export default function Testimonials() {
  return (
    <section className="section-pad py-28 bg-base-800/30 border-y border-base-700">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-4">04 — In the field</p>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-ink-100 tracking-tight mb-14 max-w-2xl">
          What changes on the ground.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {QUOTES.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border border-base-600 p-7 bg-base-900/60"
            >
              <blockquote className="text-ink-200 leading-relaxed text-[15px]">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-base-700">
                <p className="text-sm text-ink-100">{t.name}</p>
                <p className="text-xs text-ink-500 mt-0.5">{t.org}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
