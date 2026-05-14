"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";

const stats = [
  {
    value: "10+",
    label: "Years Experience",
    colSpan: "col-span-2",
    dark: false,
    large: true,
  },
  {
    value: "150+",
    label: "Projects Completed",
    colSpan: "col-span-1",
    dark: true,
    large: false,
  },
  {
    value: "100%",
    label: "Client Satisfaction",
    colSpan: "col-span-1",
    dark: false,
    large: false,
    accent: true,
  },
];

function AnimatedCounter({ value, isInView }) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numericValue, { duration: 2.5, ease: "easeOut", delay: 0.2 });
      return controls.stop;
    }
  }, [isInView, numericValue, count]);

  return <motion.span>{rounded}</motion.span>;
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className={`${stat.colSpan} border border-primary p-6 flex flex-col justify-center min-h-[160px] relative overflow-hidden
        ${stat.dark ? "bg-primary-container text-white" : "bg-surface"}
      `}
    >
      {stat.accent && (
        <div className="absolute top-0 right-0 w-14 h-14 border-t border-r border-secondary opacity-40 m-2" />
      )}
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
        className={`font-anton leading-none block mb-2 ${
          stat.large
            ? "text-[72px]"
            : "text-[48px]"
        } ${stat.dark ? "text-white" : "text-primary"}`}
      >
        <AnimatedCounter value={stat.value} isInView={isInView} />
      </motion.span>
      <span
        className={`font-mono text-[11px] tracking-[0.1em] font-bold uppercase border-t pt-2 ${
          stat.dark
            ? "text-inverse-primary border-inverse-primary/30"
            : "text-on-surface-variant border-outline-variant"
        } ${stat.large ? "w-1/2" : "w-full"}`}
      >
        {stat.label}
      </span>
    </motion.div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-5 md:px-16 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Column: Story */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="col-span-1 md:col-span-6 border-l-2 border-secondary pl-6 py-4"
        >
          <p className="font-mono text-[11px] tracking-[0.12em] font-bold text-secondary mb-4 uppercase">
            The Story
          </p>
          <h2 className="font-anton text-[40px] md:text-[56px] leading-tight text-primary mb-6">
            More Than Just Building, We Create Spaces
          </h2>
          <div className="font-inter text-[16px] leading-7 text-on-surface-variant space-y-4 max-w-prose">
            <p>
              Founded on the principles of structural integrity and uncompromising
              quality, Grandeur Builders has spent over a decade redefining the
              architectural landscape. We don't just pour concrete and erect steel;
              we engineer environments that foster growth, innovation, and lasting
              legacy.
            </p>
            <p>
              Our passion lies in the meticulous details—the precision of a joint,
              the alignment of a beam, the seamless integration of raw materials
              into a cohesive, functional masterpiece. We approach every project
              with the rigorous discipline of an executive boardroom combined with
              the raw, unstoppable energy of the work site.
            </p>
          </div>

          <motion.button
            className="mt-8 bg-accent-gold text-primary-navy font-mono text-[11px] tracking-[0.14em] font-bold uppercase px-8 py-4 hover:bg-primary-navy hover:text-white transition-colors"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            OUR FULL STORY
          </motion.button>
        </motion.div>

        {/* Right Column: Stats Bento Grid */}
        <div className="col-span-1 md:col-span-6 grid grid-cols-2 gap-2 mt-8 md:mt-0">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <motion.hr
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        className="mt-20 border-t border-outline-variant origin-left"
      />
    </section>
  );
}
