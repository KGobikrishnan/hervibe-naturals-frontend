"use client";

import React, { useState } from "react";
import { Sparkles, Mail, MapPin, Phone, ArrowUpRight, ShieldCheck, ChevronDown } from "lucide-react";
import { FaInstagram, FaPinterest, FaFacebook, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [linksOpen, setLinksOpen] = useState(false);

  return (
    <footer className="relative bg-gradient-to-b from-transparent via-[#FFF1F5]/40 to-[#FFF1F5] border-t border-[#F7C7D8]/40 pt-12 md:pt-20 pb-28 md:pb-12 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-[#E48CA6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Desktop & Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-10 md:mb-14">
          
          {/* Brand Col (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left gap-3.5">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full p-1 bg-white shadow-sm border border-[#F7C7D8]">
                <Image
                  src="/logo.png"
                  alt="Hervibe Naturals Logo"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-dark-text">
                Hervibe <span className="text-[#E48CA6] font-normal italic">Naturals</span>
              </span>
            </div>

            <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed max-w-sm">
              Organic supplements, clinical botanical skincare, and bio-individual female wellness crafted to elevate your daily vitality.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 text-[#E48CA6] mt-1">
              <a
                href="https://wa.me/919789705885"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:bg-emerald-500 transition-all p-2 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="WhatsApp Concierge"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                className="hover:text-white hover:bg-[#E48CA6] transition-all p-2 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="Instagram"
              >
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                className="hover:text-white hover:bg-[#E48CA6] transition-all p-2 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="Pinterest"
              >
                <FaPinterest className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                className="hover:text-white hover:bg-[#E48CA6] transition-all p-2 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="Facebook"
              >
                <FaFacebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links (lg:col-span-3) - Clean 2-col on mobile */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-xs font-bold text-dark-text mb-3 uppercase tracking-widest text-[#E48CA6] hidden md:block">
              Quick Links
            </h4>
            
            {/* Mobile collapsible / 2-col compact grid */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-2.5 text-center md:text-left bg-white/40 md:bg-transparent p-3 md:p-0 rounded-2xl border border-white/60 md:border-transparent">
              <a href="#hero" className="font-sans text-xs text-secondary-text hover:text-dark-text transition-colors py-1">Home</a>
              <a href="#about" className="font-sans text-xs text-secondary-text hover:text-dark-text transition-colors py-1">Our Story</a>
              <a href="#categories" className="font-sans text-xs text-secondary-text hover:text-dark-text transition-colors py-1">Collections</a>
              <a href="#ingredients" className="font-sans text-xs text-secondary-text hover:text-dark-text transition-colors py-1">Science & Actives</a>
              <a href="#testimonials" className="font-sans text-xs text-secondary-text hover:text-dark-text transition-colors py-1">Reviews</a>
              <a href="#store" className="font-sans text-xs font-semibold text-[#E48CA6] hover:text-[#d37792] transition-colors py-1">VIP Pass</a>
            </div>
          </div>

          {/* Boutique Support & Contact (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="glass-panel-glow p-4 sm:p-5 rounded-2xl border border-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-col gap-1.5 text-xs text-secondary-text text-left">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#E48CA6] shrink-0" />
                  <a href="mailto:vinonagaa151201@gmail.com" className="hover:text-dark-text transition-colors font-medium break-all">
                    vinonagaa151201@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E48CA6] shrink-0" />
                  <a href="tel:+919789705885" className="hover:text-dark-text transition-colors font-semibold text-dark-text">
                    +91 97897 05885
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#E48CA6] shrink-0" />
                  <span>Chinnamanur, Theni, Tamil Nadu</span>
                </div>
              </div>

              <a
                href="#store"
                className="shine-sweep shrink-0 px-4 py-2.5 rounded-xl text-[11px] font-bold text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] shadow-sm text-center flex items-center justify-center gap-1 uppercase tracking-wider"
              >
                <span>Get 15% VIP</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar (Ultra Compact) */}
        <div className="border-t border-[#F7C7D8]/30 pt-5 flex flex-col sm:flex-row justify-between items-center gap-2.5 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
            <span className="font-sans text-[11px] text-secondary-text">
              © {currentYear} Hervibe Naturals.
            </span>
            <span className="hidden sm:inline text-secondary-text/40">•</span>
            <span className="font-sans text-[11px] text-secondary-text">
              Crafted by{" "}
              <a
                href="https://www.navipromotions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E48CA6] hover:underline font-semibold"
              >
                Navi Promotions, Theni
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3 h-3" />
              Clean & Verified
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}


