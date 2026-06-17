"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Leaf, CheckCircle2, ShieldCheck, Heart, Apple } from "lucide-react";

export default function WhyLove() {
  const cards = [
    {
      title: "Clean & Raw Ingredients",
      desc: "Every botanical extract is sourced from its native soil, harvested at peak potency, and processed cold to preserve raw organic bio-nutrients.",
      icon: Leaf,
      cols: "md:col-span-2",
      bg: "bg-gradient-to-tr from-[#FFF9F7] to-[#FFF1F5]/40",
    },
    {
      title: "Science-Backed Wellness",
      desc: "Formulations designed alongside clinical pharmacists, validated by independent lab certification for absolute purity.",
      icon: ShieldCheck,
      cols: "md:col-span-1",
      bg: "bg-white/40",
    },
    {
      title: "Women-Centric Biology",
      desc: "We build recipes mapping to female endocrine health, iron cycles, skin pH, and natural bone density support.",
      icon: Heart,
      cols: "md:col-span-1",
      bg: "bg-white/40",
    },
    {
      title: "Organic Nutrition",
      desc: "Superfood powders formulated without dairy, gluten, heavy metals, or added sugar, delivering rich trace elements naturally.",
      icon: Apple,
      cols: "md:col-span-2",
      bg: "bg-gradient-to-br from-[#FFF1F5]/70 to-[#D9C2F0]/20",
    },
  ];

  return (
    <section id="why-love" className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-[#FFF1F5]/20 to-transparent">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E48CA6]/15 text-[#E48CA6] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">The Hervibe Standard</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text">
              Crafted with Purpose, Loved with Devotion.
            </h2>
          </div>
          <p className="font-sans text-sm text-secondary-text max-w-xs leading-relaxed">
            Discover a wellness platform designed entirely around your body's unique cycles.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`group relative overflow-hidden rounded-[2.5rem] glass-panel p-8 sm:p-10 border border-white/60 hover:border-[#E48CA6]/30 transition-all duration-500 shadow-sm ${card.cols} ${card.bg}`}
              >
                {/* Micro Ambient Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E48CA6]/5 to-[#FFF9F7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                
                {/* Header elements */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 rounded-2xl bg-white text-[#E48CA6] shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <span className="text-[10px] font-bold tracking-wider text-secondary-text uppercase bg-white/50 px-2.5 py-1 rounded-lg">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-text mb-3">
                  {card.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
                  {card.desc}
                </p>

                {/* Bottom line decorative glow */}
                <div className="absolute bottom-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[#E48CA6]/20 to-transparent translate-y-[2px] group-hover:translate-y-0 transition-transform duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
