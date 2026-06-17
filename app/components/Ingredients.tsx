"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Sprout, ShieldAlert, Heart, Layers } from "lucide-react";

export default function Ingredients() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(0);

  const ingredients = [
    {
      name: "Ashwagandha",
      tagline: "The Adaptogenic Root",
      desc: "Helps calm the central nervous system, regulate cortisol levels, and restore natural adrenal wellness.",
      benefit: "Stress balance & mental clarity",
      origin: "Ethical Indian Farms",
    },
    {
      name: "Shatavari",
      tagline: "The Queen of Herbs",
      desc: "A renowned Ayurvedic root that nurtures female hormonal balance and promotes natural vitality.",
      benefit: "Endocrine & reproductive harmony",
      origin: "Himalayan Foothills",
    },
    {
      name: "Moringa",
      tagline: "The Miracle Tree",
      desc: "Packed with over 90 nutrients and 46 antioxidants to enrich cells and stimulate daily immunity.",
      benefit: "Cellular rejuvenation & iron levels",
      origin: "Certified Organic Farms",
    },
    {
      name: "Rose Petals",
      tagline: "Ancient Beauty Active",
      desc: "Rich in vitamin C and polyphenols that calm skin inflammation, support hydration, and promote natural radiance.",
      benefit: "Radiant glow & skin hydration",
      origin: "Kashmiri Valleys",
    },
    {
      name: "Aloe Vera",
      tagline: "Soothe & Plump",
      desc: "Hydrates digestive tracks and provides amino acids that restore the skin barrier internally.",
      benefit: "Digestive comfort & skin elasticity",
      origin: "Dry Tropical Plains",
    },
    {
      name: "Hibiscus",
      tagline: "The Glow Flower",
      desc: "Supports natural collagen production and offers anti-aging support with high fruit acids.",
      benefit: "Collagen syntheses & circulation",
      origin: "Sustainable Growers",
    },
    {
      name: "Biotin",
      tagline: "Keratin Catalyst",
      desc: "Promotes strong cellular infrastructure for healthy hair follicles and nails.",
      benefit: "Thicker hair & stronger nails",
      origin: "Premium Organic Lab Sourced",
    },
    {
      name: "Collagen Support",
      tagline: "Elasticity Booster",
      desc: "Plant-derived amino acids that stimulate your body's natural collagen synthesis pathways.",
      benefit: "Firm skin & joint flexibility",
      origin: "Pure Plant Actives",
    },
  ];

  return (
    <section id="ingredients" className="relative py-20 md:py-28 overflow-hidden bg-white/30">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E48CA6]/15 text-[#E48CA6] mb-4">
            <Sprout className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Botanical Actives</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text mb-4">
            The Science of Purity
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed">
            We source clinical-grade botanical active ingredients, processing them gently to preserve their healing vibration.
          </p>
        </div>

        {/* Interactive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* List of Ingredients (Left 5 columns) */}
          <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-3">
            {ingredients.map((ing, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left px-5 py-4 rounded-2xl w-full sm:w-[48%] lg:w-full transition-all duration-300 border ${
                    isSelected
                      ? "bg-white border-[#E48CA6]/50 shadow-md shadow-[#E48CA6]/5"
                      : "bg-transparent border-transparent hover:bg-white/40"
                  } flex items-center justify-between group`}
                >
                  <div className="flex flex-col">
                    <span className={`font-serif text-base font-bold transition-colors ${
                      isSelected ? "text-dark-text" : "text-[#666666] group-hover:text-dark-text"
                    }`}>
                      {ing.name}
                    </span>
                    <span className="text-[10px] text-secondary-text">{ing.tagline}</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isSelected ? "bg-[#E48CA6] scale-125" : "bg-transparent group-hover:bg-[#E48CA6]/30"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Interactive Details Card (Right 7 columns) */}
          <div className="lg:col-span-7 h-full min-h-[380px]">
            <AnimatePresence mode="wait">
              {selectedIdx !== null && (
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border border-white/80 shadow-lg h-full flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Backdrop organic glow */}
                  <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-gradient-to-br from-[#F7C7D8]/20 to-[#D9C2F0]/20 blur-3xl -z-10" />
                  
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#E48CA6] uppercase mb-4 block">
                      Active Profile
                    </span>
                    
                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-dark-text mb-2">
                      {ingredients[selectedIdx].name}
                    </h3>
                    <p className="text-[#D4AF37] font-serif italic text-sm mb-6">
                      {ingredients[selectedIdx].tagline}
                    </p>

                    <div className="border-t border-[#F7C7D8]/30 my-6" />

                    <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed mb-8">
                      {ingredients[selectedIdx].desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#F7C7D8]/20">
                    <div>
                      <span className="text-[9px] font-bold text-secondary-text uppercase tracking-wider block mb-1">
                        Primary Benefit
                      </span>
                      <span className="font-serif text-sm font-bold text-dark-text">
                        {ingredients[selectedIdx].benefit}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-secondary-text uppercase tracking-wider block mb-1">
                        Sourced From
                      </span>
                      <span className="font-serif text-sm font-bold text-dark-text">
                        {ingredients[selectedIdx].origin}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
