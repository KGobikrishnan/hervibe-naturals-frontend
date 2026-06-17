"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";

export default function InstagramGrid() {
  const posts = [
    {
      type: "image",
      src: "/hero_product.png",
      tag: "#DailyRadiance",
      cols: "md:col-span-1 md:row-span-2",
      height: "h-[320px] md:h-[480px]",
    },
    {
      type: "quote",
      quote: "Breathe in purity, exhale radiance.",
      author: "Hervibe Wisdom",
      cols: "md:col-span-1 md:row-span-1",
      height: "h-[230px]",
      bg: "bg-gradient-to-tr from-[#FFF1F5] via-white to-[#F7C7D8]/30",
    },
    {
      type: "image",
      src: "/skincare_product.png",
      tag: "#SelfCareRitual",
      cols: "md:col-span-1 md:row-span-2",
      height: "h-[320px] md:h-[480px]",
    },
    {
      type: "vibe",
      title: "The Botanical Standard",
      desc: "Zero synthetics. 100% active organic ingredients curated with clinical dosage.",
      cols: "md:col-span-1 md:row-span-1",
      height: "h-[230px]",
      bg: "bg-gradient-to-br from-[#FFF9F7] via-white to-[#D9C2F0]/25",
    },
  ];

  return (
    <section id="gallery" className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-transparent to-[#FFF9F7]">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E48CA6]/15 text-[#E48CA6] mb-4">
            <FaInstagram className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Aesthetic Grid</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text mb-4">
            Inspiring Daily Harmony
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed">
            Follow our journey towards peak organic wellness. A glimpse into our daily botanical rituals.
          </p>
        </div>

        {/* Pinterest style Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-min">
          {posts.map((post, idx) => {
            if (post.type === "image" && post.src) {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`group relative overflow-hidden rounded-[2rem] border border-white/60 shadow-sm ${post.cols} ${post.height}`}
                >
                  <Image
                    src={post.src}
                    alt="Hervibe Naturals wellness aesthetic photo"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-sans text-xs font-semibold uppercase tracking-wider">
                      {post.tag}
                    </span>
                  </div>
                </motion.div>
              );
            }

            if (post.type === "quote") {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`rounded-[2rem] p-8 flex flex-col justify-center text-center glass-panel border border-white/70 shadow-sm relative overflow-hidden ${post.cols} ${post.height} ${post.bg}`}
                >
                  <Sparkles className="w-5 h-5 text-[#E48CA6] mx-auto mb-4 opacity-60" />
                  <p className="font-serif text-lg font-bold text-dark-text italic mb-2 leading-relaxed">
                    "{post.quote}"
                  </p>
                  <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">
                    — {post.author}
                  </span>
                </motion.div>
              );
            }

            // Fallback vibe card
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`rounded-[2rem] p-8 flex flex-col justify-center text-left glass-panel border border-white/70 shadow-sm relative overflow-hidden ${post.cols} ${post.height} ${post.bg}`}
              >
                <h3 className="font-serif text-base font-bold text-dark-text mb-2">
                  {post.title}
                </h3>
                <p className="font-sans text-xs text-secondary-text leading-relaxed">
                  {post.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
