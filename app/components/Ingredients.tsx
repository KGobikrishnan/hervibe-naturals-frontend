"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Sprout, ShieldCheck, Heart, Droplets, CheckCircle, Award } from "lucide-react";

export default function Ingredients() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const ingredients = [
    {
      name: "Ashwagandha (KSM-66®)",
      tagline: "The Full-Spectrum Adaptogen",
      desc: "Calms the central nervous system, regulates adrenal cortisol release, and elevates cellular energy for all-day focus and balanced tranquility.",
      benefit: "Cortisol balance & stress relief",
      origin: "Organically Farmed in Rajasthan",
      potency: "99.2% Standardized Withanolides",
      badge: "Clinical Standard",
    },
    {
      name: "Organic Shatavari",
      tagline: "The Ayurvedic Queen of Female Herbs",
      desc: "Rich in plant saponins that nurture estrogen equilibrium, support healthy follicular cycles, and replenish natural feminine vitality.",
      benefit: "Endocrine & cycle balance",
      origin: "Himalayan Foothills",
      potency: "100% Wildcrafted Cold-Dried",
      badge: "Hormonal Harmony",
    },
    {
      name: "Moringa Oleifera",
      tagline: "The Cellular Miracle Superfood",
      desc: "Boasting 90+ bioactive nutrients and 46 antioxidants to enrich red blood cells, boost iron bioavailability, and fortify daily immune strength.",
      benefit: "Vitality, natural iron & immunity",
      origin: "Solar-Dried Organic Estate",
      potency: "Raw Leaf Bio-Active Extraction",
      badge: "Cellular Nutrition",
    },
    {
      name: "Damask Rose Petals",
      tagline: "Timeless Ayurvedic Radiance",
      desc: "Abundant in soothing polyphenols and vitamin C that cool internal body heat (Pitta), replenish collagen, and bestow a velvety natural skin glow.",
      benefit: "Skin elasticity & internal cooling",
      origin: "Kashmiri Valley Harvest",
      potency: "Steam-Distilled Pure Extract",
      badge: "Natural Glow",
    },
    {
      name: "Aloe Vera Gel Actives",
      tagline: "Deep Cellular Hydration",
      desc: "Delivers essential polysaccharides and mucilage that repair gastrointestinal mucosa, optimizing nutrient absorption and skin bounce.",
      benefit: "Gut health & dermis hydration",
      origin: "Dry Tropical Organic Co-op",
      potency: "200:1 Concentrate (0% Aloin)",
      badge: "Micro-Hydration",
    },
    {
      name: "Wild Hibiscus Flower",
      tagline: "The Youth Infusion Botanical",
      desc: "Packed with anthocyanins and alpha-hydroxy acids (AHAs) that defend against photo-aging, stimulate micro-circulation, and purify bloodstream.",
      benefit: "Collagen synthesis & heart health",
      origin: "South Indian Western Ghats",
      potency: "High-Anthocyanin Harvest",
      badge: "Antioxidant Shield",
    },
    {
      name: "Bio-Fermented Biotin",
      tagline: "Keratin & Follicle Catalyst",
      desc: "Naturally synthesized plant biotin that deeply integrates into hair root matrices and nail keratin, accelerating density and shine.",
      benefit: "Hair thickness & nail fortitude",
      origin: "Fermented Plant Sourced",
      potency: "10,000 mcg Bioactive D-Biotin",
      badge: "Hair & Nail Vitality",
    },
    {
      name: "Marine-Free Vegan Collagen",
      tagline: "Bio-Identical Amino Matrix",
      desc: "A proprietary matrix of glycine, proline, and lysine that triggers your body's intrinsic collagen production pathways without fish or animal cruelty.",
      benefit: "Skin firmness & joint grace",
      origin: "Clean Plant Peptides",
      potency: "Complete Amino Acid Profile",
      badge: "100% Cruelty Free",
    },
  ];

  return (
    <section id="ingredients" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-white/40 via-[#FFF1F5]/30 to-white/40">
      
      {/* Decorative ambient blur */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#E48CA6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#F7C7D8] text-[#E48CA6] mb-4 shadow-sm">
            <Sprout className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Clinical Clean Alchemy</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text mb-4">
            The Science of Pure Actives
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed">
            We extract each botanical at peak therapeutic maturity, utilizing gentle cold-processing to maintain original healing phytonutrients.
          </p>
        </div>

        {/* Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* List of Ingredients (Left 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-2.5 max-h-[540px] overflow-y-auto pr-2 custom-scrollbar">
            {ingredients.map((ing, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left px-5 py-3.5 rounded-2xl w-full transition-all duration-300 border flex items-center justify-between group ${
                    isSelected
                      ? "bg-white border-[#E48CA6] shadow-md shadow-[#E48CA6]/10 translate-x-1"
                      : "bg-white/40 border-white/60 hover:bg-white hover:border-[#F7C7D8]"
                  }`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className={`font-serif text-sm sm:text-base font-bold transition-colors ${
                        isSelected ? "text-dark-text" : "text-secondary-text group-hover:text-dark-text"
                      }`}>
                        {ing.name}
                      </span>
                      {isSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E48CA6] animate-ping" />
                      )}
                    </div>
                    <span className="text-[11px] text-[#888888]">{ing.tagline}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-semibold uppercase px-2 py-0.5 rounded-md ${
                      isSelected ? "bg-[#FFF1F5] text-[#E48CA6]" : "bg-white/80 text-secondary-text"
                    }`}>
                      {ing.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Details Card (Right 7 columns) */}
          <div className="lg:col-span-7 h-full min-h-[440px]">
            <AnimatePresence mode="wait">
              {selectedIdx !== null && (
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, scale: 0.98, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="glass-panel-glow p-8 sm:p-10 rounded-[2.5rem] border border-white shadow-xl h-full flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Backdrop organic glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-[#F7C7D8]/30 via-[#D9C2F0]/20 to-transparent blur-3xl -z-10" />
                  
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-[10px] font-bold tracking-widest text-[#E48CA6] uppercase bg-white/80 px-3 py-1 rounded-full border border-[#F7C7D8]/60">
                        Botanical Monograph
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        <CheckCircle className="w-3 h-3" />
                        Heavy-Metal Tested: Passed (0.00 ppm)
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-dark-text mb-2 leading-tight">
                      {ingredients[selectedIdx].name}
                    </h3>
                    <p className="text-[#D4AF37] font-serif italic text-sm mb-6">
                      {ingredients[selectedIdx].tagline}
                    </p>

                    <div className="border-t border-[#F7C7D8]/40 my-6" />

                    <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed mb-6">
                      {ingredients[selectedIdx].desc}
                    </p>
                  </div>

                  {/* Specification Table */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#F7C7D8]/30 bg-white/40 p-4 rounded-2xl">
                    <div>
                      <span className="text-[9px] font-bold text-secondary-text uppercase tracking-wider block mb-1">
                        Primary Benefit
                      </span>
                      <span className="font-serif text-xs sm:text-sm font-bold text-dark-text">
                        {ingredients[selectedIdx].benefit}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] font-bold text-secondary-text uppercase tracking-wider block mb-1">
                        Origin & Harvesting
                      </span>
                      <span className="font-serif text-xs sm:text-sm font-bold text-dark-text">
                        {ingredients[selectedIdx].origin}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] font-bold text-secondary-text uppercase tracking-wider block mb-1">
                        Extraction Standard
                      </span>
                      <span className="font-serif text-xs sm:text-sm font-bold text-[#E48CA6]">
                        {ingredients[selectedIdx].potency}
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

