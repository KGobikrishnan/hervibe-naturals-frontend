"use client";

import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Award, ShieldCheck, Sparkles, HeartHandshake, Leaf, Zap } from "lucide-react";

export default function Trust() {
  const items = [
    {
      icon: Award,
      value: 100,
      suffix: "%",
      label: "Clean Ayurvedic Actives",
      desc: "Zero synthetic binders, talc, or hidden preservatives.",
      glow: "from-[#E48CA6]/20 to-transparent",
    },
    {
      icon: ShieldCheck,
      value: 2500,
      suffix: "+",
      label: "VIP Pre-Launch Members",
      desc: "High-intent early access community members.",
      glow: "from-[#D4AF37]/20 to-transparent",
    },
    {
      icon: Leaf,
      value: 100,
      suffix: "%",
      label: "Cruelty Free & Vegan",
      desc: "PETA certified ethical sourcing and production.",
      glow: "from-[#F7C7D8]/20 to-transparent",
    },
    {
      icon: Sparkles,
      value: 14,
      suffix: "+",
      label: "Targeted Formulations",
      desc: "Engineered specifically for female bio-individual cycles.",
      glow: "from-[#D9C2F0]/20 to-transparent",
    },
  ];

  return (
    <section id="trust" className="relative py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Animated grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="glass-panel-glow p-6 sm:p-8 rounded-[2rem] relative overflow-hidden group border border-white shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Accent glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${item.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                
                {/* Icon box */}
                <div className="inline-flex p-3 rounded-2xl bg-white text-[#E48CA6] mb-6 shadow-sm group-hover:scale-110 group-hover:bg-[#E48CA6] group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Animated counter */}
                <div className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark-text mb-2 flex items-baseline">
                  <CountUp end={item.value} enableScrollSpy scrollSpyOnce separator="," />
                  <span className="text-[#E48CA6] ml-0.5">{item.suffix}</span>
                </div>

                {/* Info Text */}
                <h3 className="font-serif text-base font-bold text-dark-text mb-1.5">
                  {item.label}
                </h3>
                <p className="font-sans text-xs text-secondary-text leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

