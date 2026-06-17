"use client";

import React from "react";
import { Sparkles, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaPinterest, FaFacebook } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-transparent to-[#FFF1F5]/50 border-t border-[#F7C7D8]/30 pt-16 pb-36 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="flex flex-col items-start gap-4">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-dark-text">
              Hervibe <span className="text-[#E48CA6]">Naturals</span>
            </span>
            <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
              Organic supplements, nourishing skincare and holistic wellness solutions designed to help women feel beautiful, confident and vibrant every day.
            </p>
            <div className="flex gap-4 text-[#E48CA6] mt-2">
              <a href="#" className="hover:text-dark-text transition-colors p-2 rounded-full bg-white border border-[#F7C7D8]/40 shadow-sm">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="hover:text-dark-text transition-colors p-2 rounded-full bg-white border border-[#F7C7D8]/40 shadow-sm">
                <FaPinterest className="w-4 h-4" />
              </a>
              <a href="#" className="hover:text-dark-text transition-colors p-2 rounded-full bg-white border border-[#F7C7D8]/40 shadow-sm">
                <FaFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-dark-text mb-4 uppercase tracking-wider">
              Navigation
            </h4>
            <div className="flex flex-col gap-2.5">
              <a href="#hero" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Home</a>
              <a href="#about" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Our Story</a>
              <a href="#categories" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Collections</a>
              <a href="#ingredients" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Ingredients</a>
              <a href="#store" className="font-sans text-xs sm:text-sm text-secondary-text hover:text-dark-text transition-colors">Coming Soon</a>
            </div>
          </div>

          {/* Contact Placeholders */}
          <div>
            <h4 className="font-serif text-sm font-bold text-dark-text mb-4 uppercase tracking-wider">
              Boutique Support
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-secondary-text">
                <Mail className="w-4 h-4 text-[#E48CA6]" />
                <a href="mailto:vinonagaa151201@gmail.com" className="font-sans text-xs sm:text-sm hover:text-dark-text transition-colors">vinonagaa151201@gmail.com</a>
              </div>
              <div className="flex items-center gap-2 text-secondary-text">
                <Phone className="w-4 h-4 text-[#E48CA6]" />
                <a href="tel:+919789705885" className="font-sans text-xs sm:text-sm hover:text-dark-text transition-colors">+91 97897 05885</a>
              </div>
              <div className="flex items-center gap-2 text-secondary-text">
                <MapPin className="w-4 h-4 text-[#E48CA6]" />
                <span className="font-sans text-xs sm:text-sm">Chinnamanur</span>
              </div>
            </div>
          </div>

          {/* Stay Tuned Box */}
          <div className="glass-panel p-6 rounded-2xl border border-white/60">
            <h4 className="font-serif text-xs font-bold text-dark-text mb-2 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#E48CA6]" />
              Store Launch
            </h4>
            <p className="font-sans text-[11px] text-secondary-text leading-relaxed mb-4">
              We are working diligently to unlock our checkout system. Stay tuned for premium offers.
            </p>
            <a href="#store" className="text-[10px] font-bold text-[#E48CA6] hover:text-[#d37792] transition-colors tracking-wider uppercase">
              Join Launch VIP List →
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F7C7D8]/30 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex flex-col gap-1 sm:text-left text-center">
            <span className="font-sans text-xs text-secondary-text">
              © {currentYear} Hervibe Naturals. All rights reserved.
            </span>
            <span className="font-sans text-[11px] text-secondary-text">
              Designed by{" "}
              <a
                href="https://www.navipromotions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E48CA6] hover:underline font-semibold"
              >
                Navi Promotions
              </a>
            </span>
          </div>
          <div className="flex gap-4 text-secondary-text text-xs">
            <a href="#" className="hover:text-dark-text transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-dark-text transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
