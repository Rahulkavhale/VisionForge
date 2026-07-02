"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Detection = {
  id: string;
  label: string;
  confidence: number;
  top: string;
  left: string;
  width: string;
  height: string;
  tone: "accent" | "success" | "amber";
};

const DETECTIONS: Detection[] = [
  {
    id: "helmet",
    label: "Helmet — worn",
    confidence: 98.2,
    top: "18%",
    left: "12%",
    width: "14%",
    height: "22%",
    tone: "success",
  },
  {
    id: "vest",
    label: "Hi-vis vest",
    confidence: 96.7,
    top: "34%",
    left: "10.5%",
    width: "17%",
    height: "30%",
    tone: "success",
  },
  {
    id: "forklift",
    label: "Forklift — active",
    confidence: 94.1,
    top: "46%",
    left: "58%",
    width: "30%",
    height: "34%",
    tone: "accent",
  },
  {
    id: "zone",
    label: "Restricted zone entry",
    confidence: 89.4,
    top: "20%",
    left: "72%",
    width: "20%",
    height: "24%",
    tone: "amber",
  },
];

const TONE_MAP: Record<Detection["tone"], string> = {
  accent: "border-accent text-accent-soft",
  success: "border-success text-success",
  amber: "border-signal-amber text-signal-amber",
};

export default function DetectionViewport() {
  const [visible, setVisible] = useState<string[]>([]);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    let i = 0;
    const reveal = setInterval(() => {
      i += 1;
      setVisible(DETECTIONS.slice(0, i).map((d) => d.id));
      if (i >= DETECTIONS.length) clearInterval(reveal);
    }, 550);

    const frameTick = setInterval(() => setFrame((f) => f + 1), 1000);

    return () => {
      clearInterval(reveal);
      clearInterval(frameTick);
    };
  }, []);

  return (
    <div className="bbox border border-base-600 bg-base-800/60 backdrop-blur-sm">
      <span className="bbox-tr" />
      <span className="bbox-bl" />

      {/* Viewport chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-base-600 font-mono text-[11px] text-ink-500">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-success animate-blink" />
          CAM_04 · LOADING_DOCK_B
        </span>
        <span>FRAME {String(frame % 1000).padStart(4, "0")}</span>
      </div>

      {/* Feed */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=1600&auto=format&fit=crop"
          alt="Warehouse loading dock monitored by VisionForge AI"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-900/80 via-transparent to-base-900/20" />
        <div className="absolute inset-0 bg-grid-pattern bg-[size:28px_28px] opacity-40" />

        {/* Scanline sweep */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-highlight/25 to-transparent animate-scan" />

        {/* Bounding boxes */}
        <AnimatePresence>
          {DETECTIONS.filter((d) => visible.includes(d.id)).map((d) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`absolute border-2 ${TONE_MAP[d.tone]}`}
              style={{ top: d.top, left: d.left, width: d.width, height: d.height }}
            >
              <span
                className={`absolute -top-6 left-0 whitespace-nowrap font-mono text-[10px] px-1.5 py-0.5 bg-base-900/90 border ${TONE_MAP[d.tone]}`}
              >
                {d.label} · {d.confidence.toFixed(1)}%
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Readout */}
      <div className="grid grid-cols-3 divide-x divide-base-600 border-t border-base-600 font-mono text-[11px] text-ink-500">
        <div className="px-4 py-2.5">
          <p className="text-ink-600">LATENCY</p>
          <p className="text-ink-100 mt-0.5">18ms</p>
        </div>
        <div className="px-4 py-2.5">
          <p className="text-ink-600">OBJECTS TRACKED</p>
          <p className="text-ink-100 mt-0.5">{visible.length} / {DETECTIONS.length}</p>
        </div>
        <div className="px-4 py-2.5">
          <p className="text-ink-600">MODEL</p>
          <p className="text-ink-100 mt-0.5">VF-Detect v4.2</p>
        </div>
      </div>
    </div>
  );
}
