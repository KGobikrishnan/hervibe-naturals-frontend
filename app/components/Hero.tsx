"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Heart, Leaf } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  const floatAnimation: any = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 2, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] md:min-h-screen pt-24 pb-12 flex items-center overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content (Left) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Under Construction Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-[#F7C7D8] shadow-sm mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E48CA6] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E48CA6]">
                Our E-Com is Coming Soon
              </span>
            </motion.div>

            {/* Large Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-dark-text leading-[1.1] mb-6"
            >
              Wellness Crafted <br />
              <span className="bg-gradient-to-r from-[#E48CA6] via-[#F7C7D8] to-[#D4AF37] bg-clip-text text-transparent">
                For Every Woman.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg text-secondary-text max-w-xl mb-6 leading-relaxed"
            >
              Organic supplements, nourishing skincare and holistic wellness solutions
              designed to help women feel beautiful, confident and vibrant every day.
            </motion.p>

            {/* Developer Credit */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-md border border-[#F7C7D8]/30 shadow-sm mb-8 text-xs sm:text-sm text-secondary-text font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-[#E48CA6] animate-ping" />
              Developed by <span className="font-semibold text-dark-text">Navi Promotions, Theni</span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href="#store"
                className="shine-sweep group relative overflow-hidden px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] shadow-lg shadow-[#E48CA6]/25 hover:shadow-xl hover:shadow-[#E48CA6]/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Notify Me</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-dark-text bg-white/50 backdrop-blur-md border border-white/80 hover:bg-white/85 hover:border-[#F7C7D8] transition-all duration-300 text-center"
              >
                Explore Our Story
              </a>
            </motion.div>

            {/* Quick trust metrics under CTA */}
            <motion.div
              variants={itemVariants}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-[#F7C7D8]/30 pt-8 w-full max-w-lg"
            >
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#E48CA6]">100%</span>
                <span className="text-xs text-secondary-text uppercase tracking-wider">Natural</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#E48CA6]">Pure</span>
                <span className="text-xs text-secondary-text uppercase tracking-wider">Botanicals</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#E48CA6]">Science</span>
                <span className="text-xs text-secondary-text uppercase tracking-wider">Backed</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Premium Floating Showcase (Right) */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-8">
            {/* Ambient Background Glow of the Product */}
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#E48CA6]/30 to-[#D9C2F0]/20 blur-3xl -z-10 animate-pulse duration-[6000ms]" />
            <div className="absolute w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-[80px] -z-10 translate-y-12" />

            <motion.div
              variants={floatAnimation}
              animate="animate"
              className="relative w-72 sm:w-88 md:w-96 aspect-square max-w-md"
            >
              {/* Logo Showcase */}
              <div className="relative w-full h-full rounded-full border border-white/60 p-8 bg-white/30 backdrop-blur-md shadow-2xl flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Hervibe Naturals Logo"
                  width={320}
                  height={320}
                  priority
                  className="object-contain drop-shadow-[0_15px_30px_rgba(228,140,166,0.25)] transition-all duration-500 hover:scale-105"
                />
              </div>

              {/* Glassmorphism USP Card 1 */}
              <motion.div
                className="absolute -top-4 -left-6 sm:-left-12 p-3 sm:p-4 rounded-2xl glass-panel flex items-center gap-3 shadow-md"
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="p-2 rounded-xl bg-gradient-to-tr from-[#E48CA6] to-[#F7C7D8] text-white">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-dark-text">Organic Actives</h4>
                  <p className="text-[10px] text-secondary-text">100% Clean Sourced</p>
                </div>
              </motion.div>

              {/* Glassmorphism USP Card 2 */}
              <motion.div
                className="absolute bottom-8 -right-4 sm:-right-8 p-3 sm:p-4 rounded-2xl glass-panel flex items-center gap-3 shadow-md"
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
                <div className="p-2 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#FFF9F7] text-dark-text">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-dark-text">Certified Pure</h4>
                  <p className="text-[10px] text-secondary-text">Lab-Tested Quality</p>
                </div>
              </motion.div>

              {/* Glassmorphism USP Card 3 */}
              <motion.div
                className="absolute -bottom-6 left-12 p-3 rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 flex items-center gap-2 shadow-sm"
                animate={{
                  x: [0, 6, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <Heart className="w-3.5 h-3.5 text-[#E48CA6] fill-[#E48CA6]" />
                <span className="text-[10px] font-semibold text-secondary-text tracking-wide uppercase">
                  Women Sourced & Made
                </span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
