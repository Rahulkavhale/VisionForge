import { Eye, Github, Linkedin, Twitter } from "lucide-react";

const COLUMNS = [
  {
    title: "Company",
    links: ["About", "Careers", "Research", "Blog"],
  },
  {
    title: "Solutions",
    links: [
      "Industrial safety",
      "Smart surveillance",
      "Warehouse AI",
      "Custom development",
    ],
  },
  {
    title: "Resources",
    links: ["Documentation", "Case studies", "Brochure", "Status"],
  },
  {
    title: "Legal",
    links: ["Privacy policy", "Terms of service", "Security"],
  },
];

export default function Footer() {
  return (
    <footer id="company" className="section-pad pt-20 pb-10 border-t border-base-700">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-[1.4fr_repeat(4,1fr)] gap-12 pb-14">
          <div>
            <a href="#top" className="flex items-center gap-2.5 mb-4">
              <span className="flex h-8 w-8 items-center justify-center border border-accent/40 bg-accent/10 text-accent-soft">
                <Eye className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span className="font-display font-semibold text-lg text-ink-100">
                VisionForge AI
              </span>
            </a>
            <p className="text-sm text-ink-500 leading-relaxed max-w-xs">
              Computer vision infrastructure for industrial safety and
              automation. Built to run at the edge, on the cameras you
              already have.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="h-9 w-9 flex items-center justify-center border border-base-600 text-ink-500 hover:text-ink-100 hover:border-accent/50 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs tracking-wider uppercase text-ink-600 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ink-400 hover:text-ink-100 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-base-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-ink-600">
            © {new Date().getFullYear()} VisionForge AI, Inc. All rights reserved.
          </p>
          <p className="text-xs text-ink-600 font-mono">
            SOC 2 Type II · Built and deployed on-prem or in the cloud
          </p>
        </div>
      </div>
    </footer>
  );
}
