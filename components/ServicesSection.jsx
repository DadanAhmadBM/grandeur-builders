"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const services = [
  {
    fig: "Fig 01",
    title: "Building & Residential",
    description:
      "From towering commercial high-rises to sprawling luxury residential complexes, our foundational building services provide unyielding structural integrity. We manage heavy-scale material logistics and massive concrete pours with pinpoint accuracy.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB-KTqeGLcREIkoiXAIDsXv_TAJI5scZUFF9g-hfUkoy6fNtHP8wChpyQyoHTLOjzX2GQyl8rhPLCUfZs6GUqzlUdoGAHCJhKmFqO3sSVsSCg2jPcPzqS4rJxO1YwxAiA24jl_K0UCRmShwQkWpENThcYDNO8hSaKPM4IO-j6INyqJBaA1GYJm-uoI2dwGCPXKEKhKQHTYjK-PX2_XxeFgE_uPZTfp43AcOByOxhujNuhOy2JN19rUamQduVqfTFbtwJU9oq02AhVYe",
    alt: "Building Construction",
  },
  {
    fig: "Fig 02",
    title: "Renovation & Restoration",
    description:
      "Breathing new life into historic frameworks. We employ meticulous preservation techniques combined with modern structural reinforcement. Our restoration process respects the original architectural intent while upgrading facilities to contemporary executive standards.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpKvTkwRiEk1fvFMyNLm-Ly0pF2luRL_dC0-pmAOZJEZ9CyYRquDJUdWnxh9siziMGNRXneGE3bJvO3fvwiRWO4m3Bcma7qjaHIx4abbp93D48zUt420MQ0wT1z7hAV3omZierOAaSqjs6T2vKzVb2stmZpytHYGT01fjXmF8JFZtSn3tTcNWTPoEy5G8PmIilyQESPO6cpdL0xhje_kcOBJONPTbDwj68nPElpxajlC5rHS6gx0w_j7EWoRSW9Nm2ninMKw0Awl4O",
    alt: "Building Renovation",
  },
  {
    fig: "Fig 03",
    title: "Architectural & Interior Design",
    description:
      "Translating corporate vision into physical reality. Our design division utilizes rigid grid systems and bold material choices—concrete, steel, and glass—to craft environments that command authority and facilitate peak operational performance.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCo2NnDJzw4lFiQ7OA3cCU7uZBxlz-9r7YW2JrAbx6V2vXZDShrnMFSVGmCfslJhU9d93l42Sj05O5PyWqccXndAJPJueEVADMUjm0W_6kItSZcSAhSjtQC_VYimeIWuBjWN8eoKSRSiDSZIWicxtZSOWddGYSwszxIjLXiHW9T81LV-lD2Bh829g83EosK7fRnA2g9UogPMHQLe1R40t6r25jQ4NaLJZAqYnldHp7PrX24Fliw_8kusfuw3DH6YNtdpth9yHHJMYYo",
    alt: "Architectural Design",
  },
  {
    fig: "Fig 04",
    title: "Project Management & Consultation",
    description:
      "Immovable oversight from blueprint to boardroom. We deploy rigorous scheduling algorithms and aggressive budget control systems. Our project managers act as the central nervous system of the site, ensuring flawless execution across all trades.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpEYvxWu8dUrOsJpcdNELs9BVvuuIsVhiIFc_Hg2ZSa4dRvd74fbMc2Kobs7ZlGnxZ2YbjEjcyMXhWSUhFo0zkwrcTlJ-k9f-G-TGYAn3GKgzBJyYloOONgPc9Cf5TvA163TBaUyz2u1WH8X0-mOfoWvfvt3cqXvz-64WXHknE-CYVrdPrurgHO-LopWPesyka4_KCTnckEzTf1ajYVhZu4rBQbvEtQIY1FLJEMiTUP0NtJ9WNZpiw2VonfrE-m_vFjxjXODoc8_wt",
    alt: "Project Management",
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: (index % 2) * 0.15, ease: "easeOut" }}
      className="border border-primary group flex flex-col cursor-pointer"
      whileHover={{ y: -8 }}
    >
      {/* Image */}
      <div className="w-full h-64 md:h-80 overflow-hidden border-b border-primary relative">
        <div className="absolute inset-0 bg-primary-container/25 z-10 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none" />
        <Image
          src={service.image}
          alt={service.alt}
          fill
          className="object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
        />
        {/* Fig label */}
        <div className="absolute top-4 right-4 bg-surface px-2 py-1 border border-primary flex items-center gap-1.5 z-20">
          <span className="w-2 h-px bg-primary transform -rotate-45 inline-block" />
          <span className="font-mono text-[10px] uppercase text-primary font-bold tracking-wider">
            {service.fig}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow bg-surface">
        <h3 className="font-anton text-[36px] md:text-[40px] leading-tight text-primary uppercase mb-4">
          {service.title}
        </h3>
        <p className="font-inter text-[16px] leading-6 text-on-surface-variant mb-8 flex-grow">
          {service.description}
        </p>
        <motion.a
          href="#"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] font-bold uppercase text-primary group-hover:text-secondary transition-colors w-fit"
          whileHover={{ x: 4 }}
        >
          Explore Capabilities
          <span className="material-symbols-outlined text-[16px]">
            arrow_forward
          </span>
        </motion.a>
      </div>
    </motion.article>
  );
}

export default function ServicesSection() {
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="w-full">
      {/* Hero */}
      <div className="w-full px-5 md:px-16 py-24 md:py-32 max-w-[1440px] mx-auto border-x border-outline-variant/20">
        <motion.div ref={heroRef} className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-[11px] tracking-[0.22em] font-bold uppercase text-secondary block mb-5 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-secondary inline-block" />
            Capabilities
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-anton text-[64px] md:text-[100px] lg:text-[120px] leading-[0.9] text-primary uppercase mb-8"
          >
            Structural Integrity.
            <br />
            Meticulous Execution.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-inter text-[18px] leading-7 text-on-surface-variant max-w-2xl"
          >
            Our comprehensive suite of services is engineered for the heavy-scale
            construction and architectural sectors. We balance raw industrial power
            with executive precision.
          </motion.p>
        </motion.div>
      </div>

      {/* Services Grid */}
      <div className="w-full px-5 md:px-16 pb-32 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.fig} service={service} index={i} />
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="w-full border-t border-b border-primary bg-primary text-white py-12 overflow-hidden relative">
        <div className="absolute inset-0 blueprint-grid opacity-100" />
        <div className="max-w-[1440px] mx-auto px-5 md:px-16 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-anton text-[40px] md:text-[48px] uppercase leading-tight"
          >
            Ready to Break Ground?
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-accent-gold text-primary-navy font-mono text-[11px] tracking-[0.14em] font-bold uppercase px-8 py-4 hover:bg-white transition-colors"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Request a Quote
          </motion.button>
        </div>
      </div>
    </section>
  );
}
