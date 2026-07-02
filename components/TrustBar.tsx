const PARTNERS = [
  "NVIDIA Jetson",
  "AWS Panorama",
  "Axis Communications",
  "Hikvision",
  "Siemens",
  "Honeywell",
  "Bosch",
  "Dell Edge",
];

export default function TrustBar() {
  const loop = [...PARTNERS, ...PARTNERS];
  return (
    <section className="border-y border-base-700 bg-base-800/40 py-8 overflow-hidden">
      <p className="section-pad text-center text-xs font-mono tracking-[0.2em] uppercase text-ink-600 mb-6">
        Deployed on hardware you already trust
      </p>
      <div className="relative">
        <div className="flex w-max animate-marquee">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="mx-8 text-ink-500 font-display text-lg whitespace-nowrap opacity-70"
            >
              {name}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-base-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-base-900 to-transparent" />
      </div>
    </section>
  );
}
