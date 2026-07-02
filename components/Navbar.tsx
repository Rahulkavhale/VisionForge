"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Solutions", href: "#solutions" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Technology", href: "#technology" },
  { label: "Company", href: "#company" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-base-900/90 backdrop-blur-md border-b border-base-700"
          : "bg-transparent"
      }`}
    >
      <nav className="section-pad flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative flex h-8 w-8 items-center justify-center border border-accent/40 bg-accent/10 text-accent-soft">
            <Eye className="h-4 w-4" strokeWidth={2.25} />
            <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 bg-success animate-blink" />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight text-ink-100">
            VisionForge<span className="text-accent-soft"> AI</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-ink-300 hover:text-ink-100 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm text-ink-300 hover:text-ink-100 transition-colors px-4 py-2"
          >
            Sign in
          </a>
          <a href="#demo" className="btn-primary text-sm">
            Request a demo
          </a>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-ink-100 p-2 -mr-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-base-900 border-t border-base-700 section-pad py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-ink-300 hover:text-ink-100 text-sm"
            >
              {link.label}
            </a>
          ))}
          <a href="#demo" className="btn-primary text-sm justify-center mt-2">
            Request a demo
          </a>
        </div>
      )}
    </motion.header>
  );
}
