"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 overflow-hidden bg-[#e2e4e8]"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <Image
          src="/images/hero-bg.png"
          alt="Construction site background"
          fill
          className="object-cover opacity-25 grayscale"
          priority
        />
      </motion.div>

      {/* Architectural Grid Overlay */}
      <div className="absolute inset-0 z-[1] architectural-grid opacity-50" />

      {/* Corner accent lines */}
      <div className="absolute top-28 left-5 md:left-16 z-[2] w-16 h-16 border-t-2 border-l-2 border-primary-navy/30" />
      <div className="absolute bottom-10 right-5 md:right-16 z-[2] w-16 h-16 border-b-2 border-r-2 border-accent-gold/40" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center flex flex-col items-center px-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y: textY, opacity }}
      >
        {/* Display heading */}
        <motion.div variants={itemVariants} className="relative flex justify-center w-full mb-6">
          <h1 className="font-anton text-[64px] sm:text-[80px] md:text-[110px] lg:text-[140px] leading-[1.1] tracking-tighter text-center text-primary uppercase drop-shadow-xl z-10">
            We build<br />what you dream
          </h1>
          {/* Accent shadow text behind */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <span className="font-anton text-[64px] sm:text-[80px] md:text-[110px] lg:text-[140px] leading-[1.1] tracking-tighter text-center text-primary-navy opacity-[0.04] uppercase select-none translate-y-2">
              We build<br />what you dream
            </span>
          </div>
        </motion.div>

        {/* Description + CTA */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col items-center gap-6"
        >
          <p className="font-inter text-[16px] md:text-[18px] leading-7 text-primary-navy max-w-lg text-center bg-white/40 backdrop-blur-md px-6 py-4 rounded-lg border border-white/60 shadow-sm">
            From concept to realization, we deliver professional, timely, and high-quality construction services for both residential and commercial sectors.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <motion.button
              className="bg-primary-navy text-white px-10 py-4 font-mono text-[11px] tracking-[0.14em] font-bold uppercase shadow-xl hover:bg-accent-gold hover:text-primary-navy transition-colors"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              BOOK AN APPOINTMENT
            </motion.button>
            <motion.button
              className="border-2 border-primary-navy text-primary-navy px-8 py-4 font-mono text-[11px] tracking-[0.14em] font-bold uppercase hover:bg-primary-navy hover:text-white transition-colors"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              OUR SERVICES
            </motion.button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2"
          variants={itemVariants}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary-navy/50 uppercase">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-primary-navy/40 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
