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
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCarP2B3M2_tGx2V4oEzRYtoJIxWJrFdf8JsITAksFZ5xVpQK6BxJrJCju7QqQtqvs8rK0CXUMCEDIWXJ0wm2TgFNYDhmM7g8JJ71IJ3qKYj4hf6MpJ0UQ1lKxee8XPHWO2rmb3PWGoiPw58uL8Z2sSZYgCr3f3lLNOloN4tltJrWgvrQ6B58aafmCT6LqdLC1gCFYczRBkWaqep5_t4_mItNCeaSll6_hg3o6FHmVwogCUblVb7MzrBH1zNqEuRmH7OENqxKElbMCJ"
          alt="Construction site background"
          fill
          className="object-cover opacity-35 grayscale"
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
        {/* Eyebrow label */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary-navy/60 inline-block" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-primary-navy uppercase font-bold">
            We build what you
          </span>
          <span className="w-8 h-px bg-primary-navy/60 inline-block" />
        </motion.div>

        {/* Display heading */}
        <motion.div variants={itemVariants} className="relative">
          <h1 className="font-anton text-[90px] md:text-[220px] lg:text-[280px] leading-[0.85] text-accent-gold uppercase tracking-tighter drop-shadow-2xl">
            DREAM
          </h1>
          {/* Structural accent overlay text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="font-anton text-[90px] md:text-[220px] lg:text-[280px] leading-[0.85] uppercase tracking-tighter text-primary-navy opacity-[0.06] select-none">
              DREAM
            </span>
          </div>
          {/* Floating crane image */}
          <motion.div
            className="absolute -top-10 -right-8 md:-top-20 md:-right-20 w-36 md:w-72 pointer-events-none opacity-70 mix-blend-multiply"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz5UAndVXgQrHnenGlqL5vgNNtb5mtM8jBGSyVd5PhewN8Hi8W_IsKdcBIqK2U6hr4kiofIBfefeRPgRsnZEPUpxmi7kyQMsx6iGpM_PtF8zuozb-D3O31ZcxLawW7LMboUG6ln_bCMLTEEqHaoyVnPJwS8E3wQVYnMuHBNigdRhZOf9UjOob2o4yLX2K5vx3g7_oP-r0qiGiCC4pnqQg1YjVWWcZaXfr-tPi5uWjUX1U6K2ubddpxnvFVz8QeqTBsfoaE6me77d_c"
              alt="Structural detail"
              width={400}
              height={400}
              className="grayscale rotate-12 w-full h-auto"
            />
          </motion.div>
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
