"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function About() {
  const points = [
    "Formulated exclusively for female bio-individual needs",
    "Ethically sourced, sustainably farmed active botanicals",
    "A daily ritual centered on self-love and restoration",
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-transparent to-[#FFF1F5]/30">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Elegant Image Layout (Left) */}
          <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center lg:justify-start">
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square max-w-sm sm:max-w-md">
              {/* Outer soft outline decoration */}
              <div className="absolute inset-0 rounded-[2.5rem] border border-[#F7C7D8]/60 translate-x-4 translate-y-4 -z-10" />
              
              {/* Main Image Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl relative border-4 border-white"
              >
                <Image
                  src="/skincare_product.png"
                  alt="Hervibe Naturals Luxury Skincare Bottle"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating stamp or badge */}
                <div className="absolute bottom-6 right-6 glass-panel px-4 py-2.5 rounded-full shadow-lg flex items-center gap-1.5 border border-white/80">
                  <Heart className="w-3.5 h-3.5 text-[#E48CA6] fill-[#E48CA6]" />
                  <span className="text-[10px] font-bold text-dark-text tracking-wider uppercase">
                    Self Care Ritual
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Emotional Brand Story (Right) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E48CA6]/10 text-[#E48CA6] mb-6">
              <Sparkles className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Our Philosophy
              </span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text leading-tight mb-6">
              Nourishing your body, <br />
              <span className="text-[#E48CA6] italic font-medium">honoring your light.</span>
            </h2>

            {/* Paragraphs */}
            <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed mb-6">
              At Hervibe Naturals, we believe wellness isn't a destination—it's a gorgeous daily ritual of self-care. Every woman's body transitions through distinct life cycles, each deserving dedicated nourishment, botanical purity, and scientific formulation.
            </p>
            <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed mb-8">
              We marry traditional botanical wisdom like Ayurveda with clinical research, creating luxury supplements and skincare that activate your cellular radiance. We are clean, conscious, and crafted to empower you from within.
            </p>

            {/* Key list items */}
            <div className="flex flex-col gap-3.5 w-full">
              {points.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E48CA6] shrink-0 mt-0.5" />
                  <span className="font-sans text-sm font-medium text-dark-text">
                    {pt}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
