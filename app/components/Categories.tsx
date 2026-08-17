"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowUpRight, Check, Droplet, Sparkle, Heart, Flame, Shield } from "lucide-react";

export default function Categories() {
  const [activeTab, setActiveTab] = useState("All");

  const categories = [
    {
      id: "supplements",
      type: "Supplements",
      title: "Women's Balance Supplements",
      desc: "Targeted Ayurvedic adaptogens for hormonal equilibrium, cycle rhythm, natural vitality, and calm nervous systems.",
      glow: "from-[#E48CA6]/30 via-[#F7C7D8]/20 to-transparent",
      accent: "#E48CA6",
      tag: "Hormonal & Vitality",
      icon: Heart,
      highlights: ["Ashwagandha & Shatavari", "PMS & Mood Balance", "100% Bio-Fermented"],
    },
    {
      id: "nutrition",
      type: "Nutrition",
      title: "Plant Protein & Superfood Powders",
      desc: "Vegan collagen builders, gut-friendly clean isolate, and cold-milled spirulina actives with zero bloating.",
      glow: "from-[#D4AF37]/25 via-[#FFF1F5]/40 to-transparent",
      accent: "#D4AF37",
      tag: "Clean Plant Fuel",
      icon: Flame,
      highlights: ["24g Clean Plant Protein", "BCAAs & Digestive Enzymes", "Zero Stevia Aftertaste"],
    },
    {
      id: "skincare",
      type: "Skincare",
      title: "Cellular Radiance Skincare",
      desc: "Potent cold-pressed botanical serums, antioxidant facial nectars, and barrier-repairing barrier moisturizers.",
      glow: "from-[#F7C7D8]/30 via-[#D9C2F0]/20 to-transparent",
      accent: "#E48CA6",
      tag: "Outer Youth & Glow",
      icon: Droplet,
      highlights: ["Pure Rose Otto Essence", "Plant Hyaluronic Acid", "Non-Comedogenic"],
    },
    {
      id: "haircare",
      type: "Haircare",
      title: "Scalp Therapy & Hair Elixirs",
      desc: "Biotin-fortified root energizers, rosemary scalp tinctures, and lustrous leaf conditioners for density and shine.",
      glow: "from-[#D9C2F0]/30 via-[#FFF9F7]/30 to-transparent",
      accent: "#7E69AB",
      tag: "Root Strength & Shine",
      icon: Sparkle,
      highlights: ["Cold-Pressed Bhringraj", "Micro-Biotin Complex", "Reduces Breakage by 78%"],
    },
    {
      id: "wellness",
      type: "Wellness",
      title: "Holistic Sleep & Calm Concentrates",
      desc: "Melatonin-free botanical bedtime infusions, calming lavender drops, and evening restorative teas.",
      glow: "from-[#E48CA6]/20 via-[#D4AF37]/15 to-transparent",
      accent: "#D4AF37",
      tag: "Deep Sleep & Renewal",
      icon: Shield,
      highlights: ["Chamomile & Holy Basil", "Regulates REM cycles", "Wake Up Rejuvenated"],
    },
  ];

  const tabs = ["All", "Supplements", "Skincare", "Nutrition", "Haircare", "Wellness"];

  const filtered = activeTab === "All" 
    ? categories 
    : categories.filter((c) => c.type.toLowerCase() === activeTab.toLowerCase());

  return (
    <section id="categories" className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#E48CA6]/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#D9C2F0]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#F7C7D8] text-[#E48CA6] mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Curated Portfolios</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text mb-4">
            Curated Beauty & Wellness
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed">
            Every formulation bridges traditional herbal wisdom with contemporary cellular biochemistry for visible, lasting results.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? "bg-dark-text text-white shadow-md shadow-black/10 scale-105"
                  : "bg-white/60 text-secondary-text hover:bg-white hover:text-dark-text border border-white/60"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Categories Grid (Luxury Magazine Layout) */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence>
            {filtered.map((cat, idx) => {
              const isLarge = (activeTab === "All" && (idx === 0 || idx === 1));
              const Icon = cat.icon;

              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`group relative overflow-hidden rounded-[2.5rem] glass-panel-glow p-8 flex flex-col justify-between border border-white hover:border-[#E48CA6]/50 shadow-md transition-all duration-500 hover:-translate-y-1.5 ${
                    isLarge ? "lg:col-span-2" : "lg:col-span-1"
                  }`}
                >
                  {/* Subtle Gradient Halo */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-tr ${cat.glow} opacity-40 group-hover:opacity-75 transition-opacity duration-700 -z-10`}
                  />
                  
                  {/* Top Header info */}
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-2">
                        <div className="p-2.5 rounded-2xl bg-white shadow-sm text-dark-text group-hover:bg-[#E48CA6] group-hover:text-white transition-colors duration-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span
                          className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/90 border border-white/90 shadow-sm"
                          style={{ color: cat.accent }}
                        >
                          {cat.tag}
                        </span>
                      </div>

                      <a
                        href="#store"
                        className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center border border-white text-dark-text group-hover:bg-[#E48CA6] group-hover:text-white transition-all duration-300 shadow-sm"
                        aria-label="View collection details"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                    
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dark-text mb-3 leading-snug">
                      {cat.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed mb-6">
                      {cat.desc}
                    </p>
                  </div>

                  {/* Feature Highlights Pills */}
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-[#F7C7D8]/30">
                      {cat.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-dark-text bg-white/60 px-2.5 py-1 rounded-lg border border-white/40"
                        >
                          <Check className="w-3 h-3 text-emerald-600" />
                          {h}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#store"
                      className="font-sans text-xs font-bold uppercase tracking-wider text-dark-text group-hover:text-[#E48CA6] transition-colors flex items-center gap-1.5"
                    >
                      Pre-Register Collection <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                    </a>
                  </div>

                  {/* Corner aesthetic pattern */}
                  <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full border border-white/40 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

