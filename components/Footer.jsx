"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-primary-navy text-white px-5 md:px-16 py-16">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-[28px] text-accent-gold font-light">
                account_balance
              </span>
              <span className="font-playfair text-[26px] tracking-wide font-semibold">
                Grandeur Builders
              </span>
            </div>
            <p className="font-inter text-[14px] leading-6 text-white/60 max-w-xs">
              Building excellence since 2014. We engineer environments that
              foster growth, innovation, and lasting legacy.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] font-bold uppercase text-accent-gold mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {["Home", "About Us", "Why Choose Us", "Services", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="font-inter text-[14px] text-white/60 hover:text-accent-gold transition-colors"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] font-bold uppercase text-accent-gold mb-5">
              Contact
            </p>
            <div className="space-y-3 text-white/60 font-inter text-[14px]">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[18px] text-accent-gold mt-0.5">
                  location_on
                </span>
                <span>123 Sudirman St, Central Jakarta, Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-accent-gold">
                  call
                </span>
                <span>+62 21 5555 1234</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-accent-gold">
                  mail
                </span>
                <span>info@grandeurbuilders.id</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
          <p className="font-mono text-[11px] tracking-[0.1em] text-white/40 uppercase">
            © 2024 Grandeur Builders. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] tracking-[0.1em] text-white/40 uppercase">
              TCC // STRUCTURAL INTEGRITY
            </span>
            <span className="w-px h-4 bg-white/20" />
            <span className="font-mono text-[11px] tracking-[0.1em] text-white/40 uppercase">
              ISO 9001 CERTIFIED
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
