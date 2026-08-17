"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Heart, Leaf, Star, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] md:min-h-screen pt-28 pb-16 flex items-center overflow-hidden"
    >
      {/* Decorative ambient blurred orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#F7C7D8]/30 via-[#E48CA6]/15 to-[#D9C2F0]/20 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-10 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-[100px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Hero Content (Left 7 cols) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Micro Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5 mb-6">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#F7C7D8] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#E48CA6] animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E48CA6]">
                  Pre-Launch VIP Access
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF1F5] border border-[#F7C7D8]/60 text-secondary-text text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>100% Ayurvedic & Clinical</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-dark-text leading-[1.08] mb-6"
            >
              Wellness Crafted <br />
              <span className="bg-gradient-to-r from-[#E48CA6] via-[#d47a95] to-[#D4AF37] bg-clip-text text-transparent italic font-serif">
                For Every Woman.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg text-secondary-text max-w-xl mb-6 leading-relaxed"
            >
              Organic supplements, nourishing botanical skincare, and holistic wellness solutions designed to help modern women feel radiant, balanced, and energized every single day.
            </motion.p>

            {/* Developer Tagline / Brand Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/70 backdrop-blur-md border border-[#F7C7D8]/40 shadow-sm mb-8 text-xs sm:text-sm text-secondary-text"
            >
              <div className="w-2 h-2 rounded-full bg-[#E48CA6]" />
              Crafted with care by <span className="font-semibold text-dark-text">Navi Promotions, Theni</span>
            </motion.div>

            {/* Action CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
            >
              <a
                href="#store"
                className="shine-sweep group relative overflow-hidden px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] via-[#e2839f] to-[#F7C7D8] shadow-lg shadow-[#E48CA6]/30 hover:shadow-xl hover:shadow-[#E48CA6]/40 transition-all duration-300 flex items-center justify-center gap-2.5"
              >
                <span>Claim VIP 15% Voucher</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
              <a
                href="#categories"
                className="px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-dark-text bg-white/70 backdrop-blur-md border border-white hover:bg-white hover:border-[#E48CA6]/50 shadow-sm transition-all duration-300 text-center flex items-center justify-center gap-2"
              >
                Explore Collections
              </a>
            </motion.div>

            {/* Rating & Social Trust Bar */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#F7C7D8]/40 w-full max-w-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  {["#E48CA6", "#D4AF37", "#D9C2F0", "#F7C7D8"].map((color, i) => (
                    <div
                      key={i}
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white text-white text-[10px] font-bold flex items-center justify-center shadow-sm"
                      style={{ backgroundColor: color }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                    ))}
                    <span className="font-bold text-xs text-dark-text ml-1">4.9/5</span>
                  </div>
                  <p className="text-[11px] text-secondary-text">From 2,500+ pre-launch members</p>
                </div>
              </div>

              <div className="h-6 w-px bg-[#F7C7D8]/50 hidden sm:block" />

              <div className="flex items-center gap-2 text-xs text-dark-text font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Zero Artificial Preservatives</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Luxury 3D Product Pedestal Showcase (Right 5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6">
            
            {/* Multi-layered Glass Pedestal Box */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              
              {/* Outer decorative golden rotating ring */}
              <div className="absolute inset-2 rounded-[3rem] border border-[#D4AF37]/30 rotate-3 transition-transform duration-700 pointer-events-none" />
              <div className="absolute inset-2 rounded-[3rem] border border-[#E48CA6]/30 -rotate-3 transition-transform duration-700 pointer-events-none" />

              {/* Main Frosted Glass Base Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel-glow relative w-full h-full rounded-[3rem] p-6 flex flex-col items-center justify-center shadow-2xl overflow-hidden group"
              >
                {/* Internal radial shimmer */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FFF1F5] via-white/50 to-[#F7C7D8]/20 pointer-events-none" />
                
                {/* Central Featured Visual */}
                <div className="relative w-56 sm:w-64 aspect-square z-10 flex items-center justify-center">
                  <Image
                    src="/hero_product.png"
                    alt="Hervibe Naturals Signature Wellness Formulation"
                    fill
                    priority
                    sizes="(max-width: 768px) 250px, 320px"
                    className="object-contain drop-shadow-[0_20px_35px_rgba(228,140,166,0.35)] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Floating Tag at Bottom */}
                <div className="relative z-10 mt-2 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E48CA6] bg-white/90 px-3.5 py-1 rounded-full border border-[#F7C7D8] shadow-sm">
                    Signature Glow Essence
                  </span>
                </div>
              </motion.div>

              {/* Floating Glass Pill 1 (Top Left) */}
              <motion.div
                className="absolute -top-4 -left-4 sm:-left-8 p-3 sm:p-3.5 rounded-2xl glass-panel shadow-lg flex items-center gap-3 border border-white z-20"
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="p-2 rounded-xl bg-gradient-to-tr from-[#E48CA6] to-[#F7C7D8] text-white shadow-sm">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-dark-text">100% Ayurvedic Actives</h4>
                  <p className="text-[10px] text-secondary-text">Cold-Pressed Potency</p>
                </div>
              </motion.div>

              {/* Floating Glass Pill 2 (Bottom Right) */}
              <motion.div
                className="absolute -bottom-4 -right-2 sm:-right-6 p-3 sm:p-3.5 rounded-2xl glass-panel shadow-lg flex items-center gap-3 border border-white z-20"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              >
                <div className="p-2 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#FFF9F7] text-dark-text shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-[#8a7223]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-dark-text">Lab-Tested Quality</h4>
                  <p className="text-[10px] text-secondary-text">Certified Pure</p>
                </div>
              </motion.div>

              {/* Floating Pill 3 (Top Right) */}
              <motion.div
                className="absolute top-1/2 -right-6 sm:-right-10 p-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-md flex items-center gap-2 z-20"
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <Heart className="w-3.5 h-3.5 text-[#E48CA6] fill-[#E48CA6]" />
                <span className="text-[10px] font-bold text-dark-text tracking-wide">
                  Female Bio-Optimized
                </span>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

