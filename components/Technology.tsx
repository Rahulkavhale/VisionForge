"use client";

import { motion } from "framer-motion";

const SPECS = [
  { k: "Architecture", v: "Custom YOLO-derivative + transformer re-ranker" },
  { k: "Inference hardware", v: "NVIDIA Jetson Orin / edge server / cloud GPU" },
  { k: "Throughput", v: "Up to 32 concurrent 1080p streams per unit" },
  { k: "Latency", v: "18ms median, 42ms p99" },
  { k: "Training data", v: "4.2M site-labeled frames across 11 industries" },
  { k: "Retraining", v: "Continual learning from confirmed site feedback" },
];

export default function Technology() {
  return (
    <section id="technology" className="section-pad py-28">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <p className="eyebrow mb-4">03 — Technology</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-ink-100 tracking-tight mb-6">
            Built for the edge, not the demo.
          </h2>
          <p className="text-ink-300 leading-relaxed mb-8 max-w-lg">
            Most computer vision demos run beautifully on a laptop with
            perfect lighting. VisionForge is built for the opposite: rain,
            glare, night shifts, and cameras from three different decades —
            because that's what real sites look like.
          </p>
          <div className="flex flex-wrap gap-2">
            {["PyTorch", "TensorRT", "ONNX Runtime", "Kubernetes", "gRPC", "Kafka"].map(
              (tag) => (
                <span key={tag} className="label-chip">
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="bbox border border-base-600 bg-base-800/60 font-mono text-sm"
        >
          <span className="bbox-tr" />
          <span className="bbox-bl" />
          <div className="px-5 py-3 border-b border-base-600 text-ink-600 text-xs tracking-wide uppercase">
            model_spec.yaml
          </div>
          <dl className="divide-y divide-base-700">
            {SPECS.map((s) => (
              <div key={s.k} className="flex justify-between gap-6 px-5 py-4">
                <dt className="text-ink-500">{s.k}</dt>
                <dd className="text-ink-100 text-right">{s.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
