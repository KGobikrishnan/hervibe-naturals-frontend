"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star, Quote, BadgeCheck, Sparkles } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const reviews = [
    {
      name: "Victoria H.",
      role: "Verified VIP Member",
      quote: "The supplements have completely transformed my daily energy cycle. I feel balanced, lighter, and my skin has gained a noticeable dewy radiance. Hervibe has become my non-negotiable morning ritual.",
      rating: 5,
      city: "Bengaluru",
    },
    {
      name: "Alexandra M.",
      role: "Skincare Connoisseur",
      quote: "I was fortunate to test the Radiance Elixir preview batch. It feels extraordinarily decadent—the texture is velvety, absorbing seamlessly. True luxury botanical care at its finest.",
      rating: 5,
      city: "Mumbai",
    },
    {
      name: "Sophia K.",
      role: "Holistic Nutritionist",
      quote: "The plant protein powder blends effortlessly without any chalky residue or bloating. I appreciate the strict emphasis on clinical bio-active ingredients over synthetic isolates.",
      rating: 5,
      city: "Chennai",
    },
    {
      name: "Isabella R.",
      role: "Verified VIP Member",
      quote: "Hervibe's approach to female bio-individuality is truly revolutionary. Finally, a luxury wellness brand that makes me feel seen, nurtured, and organically energized.",
      rating: 5,
      city: "Coimbatore",
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFF1F5]/60 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#F7C7D8] text-[#E48CA6] mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Early Feedback</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-text">
            Loved by Radiant Women
          </h2>
          <p className="font-sans text-sm text-secondary-text mt-3">
            Real experiences from our early testing panel across India.
          </p>
        </div>

        {/* Swiper Container */}
        <div className="px-2 py-4">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5500, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".custom-swiper-pagination" }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {reviews.map((rev, idx) => (
              <SwiperSlide key={idx}>
                <div className="glass-panel-glow p-8 rounded-[2.5rem] border border-white shadow-md min-h-[300px] flex flex-col justify-between h-full hover:border-[#E48CA6]/50 transition-all duration-300">
                  <div>
                    {/* Stars & Quote Icon */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex gap-1">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-[#E48CA6]/30" />
                    </div>

                    {/* Quote */}
                    <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed italic mb-6">
                      "{rev.quote}"
                    </p>
                  </div>

                  {/* Profile info */}
                  <div className="border-t border-[#F7C7D8]/30 pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#E48CA6] to-[#F7C7D8] flex items-center justify-center text-xs font-bold text-white uppercase shadow-sm">
                        {rev.name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-serif text-sm font-bold text-dark-text flex items-center gap-1">
                          {rev.name}
                          <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
                        </span>
                        <span className="text-[10px] text-secondary-text">
                          {rev.city} • <span className="text-[#D4AF37] font-semibold">{rev.role}</span>
                        </span>
                      </div>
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

