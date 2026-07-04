"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { siteConfig } from "@/config/content";

const footerCols = {
  services: [
    { label: "Film Direction",      href: "#services" },
    { label: "Video Editing",       href: "#services" },
    { label: "Cinematography",      href: "#services" },
    { label: "Creative Direction",  href: "#services" },
    { label: "Commercial Campaigns",href: "#services" },
    { label: "Post-Production",     href: "#services" },
  ],
  pages: [
    { label: "About",    href: "#about" },
    { label: "Work",     href: "#work" },
    { label: "Process",  href: "#process" },
    { label: "Services", href: "#services" },
    { label: "FAQ",      href: "#faq" },
    { label: "Contact",  href: "#cta" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-bg">
      <div className="container-cinematic pt-16 pb-10">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">

          {/* Brand column */}
          <div className="md:col-span-2">
            <a
              href="#"
              className="inline-block text-xl font-bold tracking-tight text-brand-text hover:text-brand-accent transition-colors mb-4"
            >
              DAVID<span className="text-brand-accent">.</span>
            </a>
            <p className="text-sm text-brand-text-secondary leading-relaxed max-w-xs mb-6">
              Multi-disciplinary filmmaker and creative director crafting cinematic
              visuals that audiences don&apos;t scroll past.
            </p>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent hover:gap-2.5 transition-all duration-300 mb-6"
            >
              Message on Instagram
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <SocialLinks iconClassName="w-4 h-4" className="gap-4" />
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text-secondary mb-5">
              Services
            </h4>
            <nav className="flex flex-col gap-3">
              {footerCols.services.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-brand-text-secondary hover:text-brand-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text-secondary mb-5">
              Navigate
            </h4>
            <nav className="flex flex-col gap-3">
              {footerCols.pages.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-brand-text-secondary hover:text-brand-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-brand-text-secondary">
            © {new Date().getFullYear()} David Damasus. All rights reserved.
          </p>
          <p className="text-xs text-brand-text-secondary">
            Filmmaker · Creative Director · Cinematographer
            {/* Attribution — enable once confirmed with the client:
            <span className="mx-1.5 text-brand-text-secondary/25">·</span>
            Website by Nexora */}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
