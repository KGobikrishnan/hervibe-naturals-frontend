"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Leaf, ShieldCheck, Heart, Sparkle } from "lucide-react";

export default function WhyLove() {
  const cards = [
    {
      title: "100% Raw & Cold-Extracted Actives",
      desc: "Every botanical extract is harvested at peak solar potency and processed in low temperatures to protect delicate phyto-enzymes and bio-nutrients.",
      icon: Leaf,
      cols: "md:col-span-2",
      bg: "bg-gradient-to-tr from-[#FFF9F7] via-white/80 to-[#FFF1F5]/60",
      accent: "#E48CA6",
    },
    {
      title: "Triple-Lab Certified Purity",
      desc: "Strict batch testing ensuring 0.00% heavy metals, pesticides, chemical preservatives, or synthetic hormone disruptors.",
      icon: ShieldCheck,
      cols: "md:col-span-1",
      bg: "bg-white/60",
      accent: "#D4AF37",
    },
    {
      title: "Female Hormonal Bio-Harmony",
      desc: "Recipes mapped directly to women's circadian rhythm, iron absorption cycles, follicular vitality, and natural collagen synthesis.",
      icon: Heart,
      cols: "md:col-span-1",
      bg: "bg-white/60",
      accent: "#E48CA6",
    },
    {
      title: "Clean Bio-Fermented Superfoods",
      desc: "Dairy-free, gluten-free vegan collagen builders and adaptogenic powders formulated for zero gastrointestinal bloat and effortless cellular uptake.",
      icon: Sparkle,
      cols: "md:col-span-2",
      bg: "bg-gradient-to-br from-[#FFF1F5]/80 via-white/80 to-[#D9C2F0]/25",
      accent: "#D4AF37",
    },
  ];

  return (
    <section id="why-love" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-[#FFF1F5]/25 via-transparent to-transparent">
      
      {/* Decorative ambient blur */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#F7C7D8] text-[#E48CA6] mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">The Hervibe Standard</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text leading-tight">
              Crafted with Purity, Loved with Devotion.
            </h2>
          </div>
          <p className="font-sans text-sm text-secondary-text max-w-xs leading-relaxed">
            Discover a holistic wellness formulation system designed exclusively around female biological harmony.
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
                className={`group relative overflow-hidden rounded-[2.5rem] glass-panel p-8 sm:p-10 border border-white hover:border-[#E48CA6]/40 transition-all duration-500 shadow-md hover:-translate-y-1.5 ${card.cols} ${card.bg}`}
              >
                {/* Micro Ambient Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E48CA6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                
                {/* Header elements */}
                <div className="flex justify-between items-start mb-6">
                  <div
                    className="p-3.5 rounded-2xl bg-white text-dark-text shadow-sm group-hover:scale-110 transition-transform duration-300"
                    style={{ color: card.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <span className="font-mono text-xs font-bold tracking-wider text-secondary-text bg-white/80 px-3 py-1 rounded-full border border-white">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-text mb-3 leading-snug">
                  {card.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
                  {card.desc}
                </p>

                {/* Bottom line decorative shimmer */}
                <div className="absolute bottom-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[#E48CA6]/30 to-transparent translate-y-[2px] group-hover:translate-y-0 transition-transform duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

