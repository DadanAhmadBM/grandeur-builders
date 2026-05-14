"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const values = [
  {
    number: "01",
    title: "Budget\nTransparency",
    description: "No hidden fees, no surprises. Detailed cost breakdowns at every phase.",
    icon: "request_quote",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-AKXe_u8zoSXMpD0FPBx_nJU1O18QllfvhLUTP1iTS0E2k4D85ynWJ3qxZKjnLe3GelRJUi9PsjbXnMCd32tMt9-vgU_kW1Z1Y5x-LixCETVO51PeedPQ8Mu9Ygfp8Cm7BPdSkIM07NPH1mP0tqILxtkIhkg6MCrGaTjmEORl29-TQUfIGnR38XU7cGBxvdhk6Emqar8IaQOzRIDl18h1ubmvYfQZgzTSNPC9SwpxbnOEfdMO2wlptXkUDPfFMT9LS4eWEqNUJBzr",
    offset: false,
  },
  {
    number: "02",
    title: "Certified\nExperts",
    description: "Elite engineers and project managers rigorously vetted for heavy-scale ops.",
    icon: "engineering",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiAFpnv25ufADQ_JbssfiT06KN9IT2HzBqK5UfOSke-CWPsTO77VNpPdYPSaRvULfCn8iswG2cGNM2Y4mpp76BOAfs0wvrZ3L5flko8nPewD7M2LHQwc8ETQakmeH5gaBgfUuzaAK0SXL5F9ULREfeMVjEb2K45UCELyqwxI4PR_Wnt4WXbt3U9JXgZ2vg7M85vhMs0BS7xpbSBaBaJT09MZvr1KqkboDtFOopERC0Tn1ZkxiKteuXa4sJlJf0pl4_Yy_Nw7SSVqch",
    offset: true,
  },
  {
    number: "03",
    title: "Ironclad\nPunctuality",
    description: "Aggressive timelines met through relentless logistical precision.",
    icon: "schedule",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfn9iJ44V0mIdzZ7np-85zABd3gxou0SuSHSY7rZisPlBe4H4BZ_MQJiRqh5Fk2aBBBQSV2rsFZa6MZZn5DWxg7ZnLG5c2-Nt20BGa6K-HQtpTnGDn6Nvf2R6pE345MSNsF-wcfJ884B37LJWLwrURTLJrWqt34OGGu_HX3Vl1K3E6axc1-5iY4pRqajNS3rzwqXBITEEojzZrIR9JJX7FdLXDU0cvNPPfydkvhjHfUaYrvVgybYyv26M_wBp_5ehAoeku6rF9ONQA",
    offset: false,
  },
  {
    number: "04",
    title: "Quality\nMaterials",
    description: "Sourcing only premium-grade, commercial structural components.",
    icon: "layers",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEH_n7RALte2is3QKvGv3YjOfUX4u0VcFU0Hl1qn3wkrG8aUuFVCpo3aktqEzcuup5dM1zCw1LIANH_Niyl9Hvdi4YUh_9zgBZe5GZqIUINxvxgITihB6Ox5b8W5qpZIaD_oPMAP4dYB5BgYsdosP6iuZ_JPS-2oc2MQQCOolrLuANReudm6EsP9-zbJT-Fw2RtLfTdgnzREssrV3gC4lV15sbhw_wd1uP4te1LY2VSLGfi8g26KdmoGVmwaQRzBv_imTqEO3ukg7x",
    offset: true,
  },
];

function ValueCard({ value, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.12, ease: "easeOut" }}
      className={`group bg-surface border border-primary flex flex-col h-[500px] cursor-pointer
        ${value.offset ? "lg:translate-y-8" : ""}
      `}
      whileHover={{ y: value.offset ? 24 : -8 }}
    >
      {/* Image */}
      <div className="h-1/2 w-full overflow-hidden border-b border-primary relative">
        <motion.div
          className="absolute inset-0 bg-primary-container/25 z-10 transition-colors duration-500"
          whileHover={{ opacity: 0 }}
        />
        <Image
          src={value.image}
          alt={value.title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="h-1/2 p-6 flex flex-col justify-between relative">
        <div>
          <span className="font-mono text-[11px] tracking-[0.1em] font-bold text-secondary block mb-3">
            {value.number} // VALUE
          </span>
          <h3 className="font-anton text-[30px] leading-tight text-primary uppercase whitespace-pre-line">
            {value.title}
          </h3>
        </div>
        <div className="flex items-center justify-between border-t border-outline-variant pt-4 mt-3">
          <span className="font-inter text-[14px] text-on-surface-variant leading-5 line-clamp-2 flex-1 pr-4">
            {value.description}
          </span>
          <motion.span
            className="material-symbols-outlined text-secondary flex-shrink-0"
            whileHover={{ rotate: 15, scale: 1.2 }}
          >
            {value.icon}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="services" className="w-full">
      {/* Intro */}
      <div className="w-full bg-background px-5 md:px-16 pt-24 pb-16 relative overflow-hidden">
        {/* Grid lines background */}
        <div className="absolute inset-0 pointer-events-none flex">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="flex-1 border-r border-primary/5 hidden md:block last:border-r-0"
            />
          ))}
        </div>

        <div
          className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6"
          ref={headerRef}
        >
          <div className="col-span-1 md:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-7"
            >
              <div className="w-10 h-px bg-secondary" />
              <span className="font-mono text-[11px] tracking-[0.22em] font-bold text-secondary uppercase">
                Core Values
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-anton text-[72px] md:text-[110px] lg:text-[120px] leading-[0.9] text-primary uppercase mb-8"
            >
              The Foundation
              <br />
              Of Our Success
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="col-span-1 md:col-span-4 flex items-end pb-4 border-b md:border-b-0 border-primary md:border-l border-outline-variant pl-0 md:pl-6"
          >
            <p className="font-inter text-[18px] leading-7 text-on-surface-variant max-w-sm">
              We build more than structures; we build trust. Our unwavering
              commitment to precision, transparency, and quality ensures every
              project stands the test of time.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="w-full bg-primary-container py-24 px-5 md:px-16 border-t border-primary relative">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <ValueCard key={value.number} value={value} index={i} />
            ))}
          </div>
        </div>

        {/* Bottom accent */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="max-w-[1440px] mx-auto mt-20 flex items-center justify-between border-t border-primary-fixed/30 pt-4"
        >
          <span className="font-mono text-[11px] tracking-[0.1em] font-bold text-inverse-primary">
            TCC // STRUCTURAL INTEGRITY
          </span>
          <span className="font-mono text-[11px] tracking-[0.1em] font-bold text-inverse-primary hidden md:block">
            ISO 9001 CERTIFIED
          </span>
        </motion.div>
      </div>
    </section>
  );
}
