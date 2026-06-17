"use client";

import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Award, ShieldAlert, Sparkles, HeartHandshake } from "lucide-react";

export default function Trust() {
  const items = [
    {
      icon: Award,
      value: 100,
      suffix: "%",
      label: "Natural Ingredients",
      desc: "Zero synthetic fillers, binders, or artificial preservatives.",
    },
    {
      icon: ShieldAlert,
      value: 50,
      suffix: "k+",
      label: "Women Pre-Registered",
      desc: "Eagerly waiting for the boutique launch.",
    },
    {
      icon: Sparkles,
      value: 100,
      suffix: "%",
      label: "Cruelty Free & Vegan",
      desc: "PETA certified ethical sourcing and production.",
    },
    {
      icon: HeartHandshake,
      value: 12,
      suffix: "+",
      label: "Women Formulations",
      desc: "Targeted clinical actives for female health phases.",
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden group border border-white/60"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#F7C7D8]/10 to-[#D9C2F0]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                
                {/* Icon box */}
                <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-[#FFF1F5] to-[#F7C7D8]/30 text-[#E48CA6] mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Animated counter */}
                <div className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark-text mb-2 flex items-baseline">
                  <CountUp end={item.value} enableScrollSpy scrollSpyOnce />
                  <span className="text-[#E48CA6] ml-0.5">{item.suffix}</span>
                </div>

                {/* Info Text */}
                <h3 className="font-serif text-base font-bold text-dark-text mb-2">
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
