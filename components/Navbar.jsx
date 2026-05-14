"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Services", href: "#services" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`flex justify-between items-center px-5 md:px-16 py-5 w-full z-50 fixed top-0 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-outline-variant/40"
            : "bg-white/70 backdrop-blur-sm border-b border-outline-variant/20"
        }`}
      >
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <span className="material-symbols-outlined text-[32px] text-primary-navy font-light">
            account_balance
          </span>
          <span className="font-playfair text-[26px] tracking-wide text-primary-navy leading-none font-semibold">
            Grandeur Builders
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              onClick={() => setActiveLink(link.label)}
              className={`font-mono text-[11px] tracking-[0.12em] font-bold uppercase transition-colors duration-200 pb-1 ${
                activeLink === link.label
                  ? "text-primary-navy border-b-2 border-accent-gold"
                  : "text-on-surface-variant hover:text-accent-gold"
              }`}
              whileHover={{ y: -1 }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          className="hidden md:block bg-primary-navy text-white px-7 py-3 font-mono text-[11px] tracking-[0.14em] font-bold uppercase hover:bg-accent-gold hover:text-primary-navy transition-colors shadow-lg shadow-primary-navy/20"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          CALL US
        </motion.button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-primary-navy"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[28px]">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[73px] left-0 right-0 z-40 bg-white border-b border-outline-variant shadow-xl md:hidden"
          >
            <div className="flex flex-col px-5 py-6 gap-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => {
                    setActiveLink(link.label);
                    setMenuOpen(false);
                  }}
                  className={`font-mono text-[12px] tracking-[0.14em] font-bold uppercase py-2 border-b border-outline-variant/40 ${
                    activeLink === link.label
                      ? "text-primary-navy"
                      : "text-on-surface-variant"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <button className="mt-2 bg-primary-navy text-white py-4 font-mono text-[11px] tracking-[0.14em] font-bold uppercase hover:bg-accent-gold hover:text-primary-navy transition-colors">
                CALL US
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
