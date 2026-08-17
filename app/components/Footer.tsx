"use client";

import React from "react";
import { Sparkles, Mail, MapPin, Phone, ArrowUpRight, ShieldCheck, Heart } from "lucide-react";
import { FaInstagram, FaPinterest, FaFacebook, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-transparent via-[#FFF1F5]/40 to-[#FFF1F5] border-t border-[#F7C7D8]/40 pt-20 pb-36 md:pb-14 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#E48CA6]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full p-1 bg-white shadow-sm border border-[#F7C7D8]">
                <Image
                  src="/logo.png"
                  alt="Hervibe Naturals Logo"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-dark-text">
                Hervibe <span className="text-[#E48CA6] font-normal italic">Naturals</span>
              </span>
            </div>

            <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
              Organic adaptogenic supplements, clinical botanical skincare, and bio-individual female wellness solutions crafted to elevate your daily vitality.
            </p>

            <div className="flex gap-3 text-[#E48CA6] mt-2">
              <a
                href="https://wa.me/919789705885"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:bg-emerald-500 transition-all p-2.5 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="WhatsApp Concierge"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="hover:text-white hover:bg-[#E48CA6] transition-all p-2.5 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="hover:text-white hover:bg-[#E48CA6] transition-all p-2.5 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="Pinterest"
              >
                <FaPinterest className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="hover:text-white hover:bg-[#E48CA6] transition-all p-2.5 rounded-full bg-white border border-[#F7C7D8]/60 shadow-sm"
                aria-label="Facebook"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="font-serif text-xs font-bold text-dark-text mb-5 uppercase tracking-widest text-[#E48CA6]">
              Explore
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#hero" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Home & Vision</a>
              <a href="#about" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Our Story & Craft</a>
              <a href="#categories" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Curated Portfolios</a>
              <a href="#ingredients" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Active Monograph</a>
              <a href="#testimonials" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Client Voices</a>
              <a href="#store" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">VIP Pre-Registration</a>
            </div>
          </div>

          {/* Boutique Concierge */}
          <div>
            <h4 className="font-serif text-xs font-bold text-dark-text mb-5 uppercase tracking-widest text-[#E48CA6]">
              Boutique Support
            </h4>
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-2.5 text-secondary-text">
                <Mail className="w-4 h-4 text-[#E48CA6] shrink-0" />
                <a href="mailto:vinonagaa151201@gmail.com" className="font-sans text-xs sm:text-sm hover:text-dark-text transition-colors break-all">
                  vinonagaa151201@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-secondary-text">
                <Phone className="w-4 h-4 text-[#E48CA6] shrink-0" />
                <a href="tel:+919789705885" className="font-sans text-xs sm:text-sm hover:text-dark-text transition-colors font-medium">
                  +91 97897 05885
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-secondary-text">
                <MapPin className="w-4 h-4 text-[#E48CA6] shrink-0" />
                <span className="font-sans text-xs sm:text-sm">Chinnamanur, Theni, Tamil Nadu</span>
              </div>
            </div>
          </div>

          {/* Stay Tuned VIP Box */}
          <div className="glass-panel-glow p-6 rounded-3xl border border-white shadow-md flex flex-col justify-between">
            <div>
              <h4 className="font-serif text-xs font-bold text-dark-text mb-2 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E48CA6]" />
                VIP Opening Voucher
              </h4>
              <p className="font-sans text-[11px] text-secondary-text leading-relaxed mb-4">
                Receive our curated private launch invitation with a 15% inaugural voucher code.
              </p>
            </div>
            
            <a
              href="#store"
              className="shine-sweep inline-flex items-center justify-center gap-1 px-4 py-3 rounded-full text-[11px] font-bold text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] shadow-md hover:shadow-lg transition-all uppercase tracking-wider text-center"
            >
              <span>Claim VIP Code</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F7C7D8]/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex flex-col gap-1 sm:text-left text-center">
            <span className="font-sans text-xs text-secondary-text">
              © {currentYear} Hervibe Naturals. All rights reserved.
            </span>
            <span className="font-sans text-[11px] text-secondary-text">
              Developed with pride by{" "}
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

          <div className="flex items-center gap-4 text-secondary-text text-xs">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Secure & Clean
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

