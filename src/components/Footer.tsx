"use client";

import { motion } from "framer-motion";
import SocialLinks from "./SocialLinks";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#cta" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-bg">
      <div className="container-cinematic py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <a
              href="#"
              className="text-lg font-bold tracking-tight text-brand-text hover:text-brand-accent transition-colors"
            >
              DAVID DAMASUS
            </a>
            <p className="text-sm text-brand-text-secondary mt-2 max-w-xs">
              Filmmaker • Creative Director • Cinematographer
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-brand-text-secondary hover:text-brand-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <SocialLinks iconClassName="w-4 h-4" />
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 pt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-text-secondary/60"
        >
          <p>
            &copy; {new Date().getFullYear()} David Damasus. All rights reserved.
          </p>
          <p>
            Designed & built with intention. Not just a portfolio — a statement.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
