"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";

export default function Categories() {
  const categories = [
    {
      title: "Women's Supplements",
      desc: "Hormonal equilibrium, daily energy, and biological vitality tablets.",
      glow: "from-[#E48CA6]/30 to-[#F7C7D8]/10",
      accent: "#E48CA6",
      tag: "Daily Wellness",
    },
    {
      title: "Protein & Nutrition Powders",
      desc: "Vegan collagen boosters, beauty protein powders, and green active blends.",
      glow: "from-[#D4AF37]/25 to-transparent",
      accent: "#D4AF37",
      tag: "Plant Energy",
    },
    {
      title: "Skin Care Collection",
      desc: "Rich serums, organic face oils, and high-performance botanical moisturizers.",
      glow: "from-[#F7C7D8]/30 to-[#D9C2F0]/20",
      accent: "#F7C7D8",
      tag: "Outer Radiance",
    },
    {
      title: "Hair Care Collection",
      desc: "Scalp stimulants, biotin root therapy, and nourishing leaf conditioners.",
      glow: "from-[#D9C2F0]/30 to-transparent",
      accent: "#D9C2F0",
      tag: "Strength & Shine",
    },
    {
      title: "Beauty Wellness Essentials",
      desc: "Sleep-inducing teas, bath elixirs, and holistic glow concentrates.",
      glow: "from-[#E48CA6]/20 to-[#D4AF37]/10",
      accent: "#E48CA6",
      tag: "Holistic Sleep",
    },
  ];

  return (
    <section id="categories" className="relative py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E48CA6]/15 text-[#E48CA6] mb-4">
            <Sparkles className="w-3 h-3" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Collections</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text mb-4">
            Curated Beauty & Wellness
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed">
            Every creation is a harmony of organic purity and bio-active clinical strength.
          </p>
        </div>

        {/* Categories Grid (Luxury Magazine Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, idx) => {
            const isLarge = idx === 0 || idx === 1;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-[2rem] glass-panel p-8 min-h-[300px] flex flex-col justify-between border border-white/60 hover:border-[#E48CA6]/30 shadow-sm transition-all duration-300 ${
                  isLarge ? "lg:col-span-2" : "lg:col-span-1"
                }`}
              >
                {/* Background Glow Mesh */}
                <div
                  className={`absolute inset-0 bg-gradient-to-tr ${cat.glow} opacity-30 group-hover:opacity-60 transition-opacity duration-700 -z-10`}
                />
                
                {/* Top content */}
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span
                      className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/80 border border-white"
                      style={{ color: cat.accent }}
                    >
                      {cat.tag}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center border border-white/80 text-dark-text group-hover:bg-[#E48CA6] group-hover:text-white transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  
                  <h3 className="font-serif text-2xl font-bold text-dark-text mb-3 leading-tight">
                    {cat.title}
                  </h3>
                </div>

                {/* Description & Action */}
                <div>
                  <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed mb-6 max-w-md">
                    {cat.desc}
                  </p>
                  <a
                    href="#store"
                    className="font-sans text-xs font-bold uppercase tracking-wider text-dark-text group-hover:text-[#E48CA6] transition-colors flex items-center gap-1"
                  >
                    Discover Collection <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </div>

                {/* Decorative golden circle overlay in corner */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full border border-white/30 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
