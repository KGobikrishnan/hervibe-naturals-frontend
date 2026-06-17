"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star, Quote } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const reviews = [
    {
      name: "Victoria H.",
      role: "Verified Member",
      quote: "The supplements have completely restored my daily energy cycle. I feel balanced, lighter, and my skin has gained a noticeable glow. Hervibe has become my essential morning ritual.",
      rating: 5,
    },
    {
      name: "Alexandra M.",
      role: "Skincare Connoisseur",
      quote: "I was lucky to preview the Radiance Elixir serum. It feels incredibly premium—the texture is velvety, absorbing instantly. It is luxury bottle-focused self-care at its best.",
      rating: 5,
    },
    {
      name: "Sophia K.",
      role: "Nutrition Enthusiast",
      quote: "The plant protein powder mixes beautifully without any chalky texture. I love that it focuses on clean bio-active ingredients instead of synthetic fillers. Highly recommended!",
      rating: 5,
    },
    {
      name: "Isabella R.",
      role: "Verified Member",
      quote: "Hervibe's approach to women's biology is so refreshing. Finally, a premium wellness brand that makes me feel seen, supported, and truly nourished.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="relative py-20 md:py-28 overflow-hidden bg-white/20">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest text-[#E48CA6] uppercase mb-3 block">
            Client Voices
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text">
            Loved by Radiant Women
          </h2>
        </div>

        {/* Swiper Container */}
        <div className="px-2 py-4">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".custom-swiper-pagination" }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {reviews.map((rev, idx) => (
              <SwiperSlide key={idx}>
                <div className="glass-panel p-8 rounded-[2rem] border border-white/60 shadow-sm min-h-[280px] flex flex-col justify-between h-full hover:border-[#E48CA6]/30 transition-all duration-300">
                  <div>
                    {/* Stars & Quote Icon */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex gap-1">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-[#E48CA6]/30" />
                    </div>

                    {/* Quote */}
                    <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed italic mb-6">
                      "{rev.quote}"
                    </p>
                  </div>

                  {/* Profile info */}
                  <div className="border-t border-[#F7C7D8]/30 pt-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E48CA6] to-[#F7C7D8] flex items-center justify-center text-[10px] font-bold text-white uppercase shadow-sm">
                      {rev.name[0]}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-xs font-bold text-dark-text">
                        {rev.name}
                      </span>
                      <span className="text-[9px] text-[#D4AF37] font-medium tracking-wide uppercase">
                        {rev.role}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom pagination positioning */}
          <div className="custom-swiper-pagination flex justify-center gap-2 mt-4" />
        </div>

      </div>
    </section>
  );
}
