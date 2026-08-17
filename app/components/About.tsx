"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, CheckCircle2, ShieldCheck, Flower2 } from "lucide-react";
import Image from "next/image";

export default function About() {
  const points = [
    {
      title: "Bio-Individual Female Optimization",
      desc: "Formulated specifically for women's shifting monthly rhythms, hormonal synthesis, and metabolic vitality.",
    },
    {
      title: "Wildcrafted Botanical Standards",
      desc: "Sourced from regenerative, chemical-free organic farms at peak therapeutic potency.",
    },
    {
      title: "Holistic Daily Rituals",
      desc: "Transforming mundane daily nutrition into an intentional, self-honoring wellness moment.",
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-36 overflow-hidden bg-gradient-to-b from-transparent via-[#FFF1F5]/25 to-transparent">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#F7C7D8]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Elegant Image & Badge Stack (Left 5 cols) */}
          <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5]">
              
              {/* Outer soft outline backdrop */}
              <div className="absolute inset-0 rounded-[3rem] border border-[#F7C7D8] translate-x-3 translate-y-3 -z-10 bg-white/30" />
              
              {/* Main Image Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl relative border-4 border-white group"
              >
                <Image
                  src="/skincare_product.png"
                  alt="Hervibe Naturals Luxury Skincare Bottle"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating stamp or badge */}
                <div className="absolute bottom-6 right-6 glass-panel-glow px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-white">
                  <Flower2 className="w-4 h-4 text-[#E48CA6]" />
                  <span className="text-[10px] font-bold text-dark-text tracking-widest uppercase">
                    100% Pure Plant Ritual
                  </span>
                </div>
              </motion.div>

              {/* Floating micro testimonial card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -top-6 -left-6 sm:-left-8 glass-panel p-4 rounded-2xl shadow-xl border border-white max-w-[210px] hidden sm:block"
              >
                <div className="flex items-center gap-1.5 text-[#D4AF37] mb-1">
                  <Heart className="w-3.5 h-3.5 fill-[#E48CA6] text-[#E48CA6]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-dark-text">Our Promise</span>
                </div>
                <p className="text-[11px] text-secondary-text leading-snug">
                  "No synthetics, no shortcuts. Just pure botanical reverence."
                </p>
              </motion.div>

            </div>
          </div>

          {/* Emotional Brand Story (Right 7 cols) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#F7C7D8] text-[#E48CA6] mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                The Heritage & Vision
              </span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text leading-[1.15] mb-6">
              Nourishing your body, <br />
              <span className="bg-gradient-to-r from-[#E48CA6] via-[#d47a95] to-[#D4AF37] bg-clip-text text-transparent italic font-serif">
                honoring your inner light.
              </span>
            </h2>

            {/* Paragraphs */}
            <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed mb-4">
              At Hervibe Naturals, we believe wellness isn't a complex regime—it is a sacred daily rhythm of self-love and nourishment. Every woman's biology navigates continuous cycles of strength, rest, and renewal.
            </p>
            <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed mb-8">
              We seamlessly unite ancient botanical traditions with peer-reviewed nutritional science, creating clean supplements and radiance skincare formulated to empower your body at the cellular level.
            </p>

            {/* Key list items */}
            <div className="flex flex-col gap-4 w-full">
              {points.map((pt, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white hover:bg-white/80 transition-colors duration-300"
                >
                  <div className="p-2 rounded-xl bg-gradient-to-tr from-[#FFF1F5] to-[#F7C7D8]/50 text-[#E48CA6] shrink-0 mt-0.5 shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm sm:text-base font-bold text-dark-text">
                      {pt.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-secondary-text mt-0.5 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

