"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "Our Story", href: "#about" },
    { label: "Collections", href: "#categories" },
    { label: "Science & Actives", href: "#ingredients" },
    { label: "Pre-Launch VIP", href: "#store" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-8 md:py-4 transition-all duration-300">
      <nav
        className={`mx-auto max-w-7xl rounded-full px-5 py-3 md:px-8 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-2xl border border-white/90 shadow-lg shadow-[#E48CA6]/10"
            : "bg-white/40 backdrop-blur-md border border-white/40 shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 md:w-10 md:h-10 transition-transform duration-300 group-hover:scale-105 rounded-full p-1 bg-white shadow-sm border border-[#F7C7D8]">
              <Image
                src="/logo.png"
                alt="Hervibe Naturals Logo"
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold tracking-wide text-dark-text leading-tight flex items-center gap-1">
                Hervibe <span className="text-[#E48CA6] font-normal italic">Naturals</span>
              </span>
              <span className="text-[8px] font-sans uppercase tracking-widest text-[#D4AF37] font-semibold">
                Holistic Women Care
              </span>
            </div>
          </a>

          {/* Navigation Items (Desktop) */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-xs uppercase tracking-wider font-semibold text-secondary-text hover:text-dark-text transition-colors duration-300 relative group py-1"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#E48CA6] to-[#D4AF37] transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/919789705885?text=Hello%20Hervibe%20Naturals,%20I%20would%20like%20to%20know%20more%20about%20your%20upcoming%20wellness%20collections!"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-secondary-text hover:text-[#E48CA6] px-3 py-2 transition-colors flex items-center gap-1"
            >
              <span>Concierge</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>

            <a
              href="#store"
              className="shine-sweep relative overflow-hidden px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] to-[#d97d98] hover:shadow-lg hover:shadow-[#E48CA6]/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              VIP Pass
            </a>
          </div>

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2.5 rounded-full bg-white/60 border border-white/80 hover:bg-white text-dark-text transition-all"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (Glass dropdown) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-20 left-4 right-4 z-40 md:hidden glass-panel-glow rounded-3xl p-6 shadow-2xl border border-white"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-base font-semibold text-dark-text hover:text-[#E48CA6] py-2.5 border-b border-[#F7C7D8]/30 transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-40 text-dark-text" />
                </a>
              ))}

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="https://wa.me/919789705885"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center py-3 rounded-full font-semibold text-xs uppercase tracking-wider text-dark-text bg-white border border-[#F7C7D8] shadow-sm flex items-center justify-center gap-2"
                >
                  WhatsApp Concierge
                </a>

                <a
                  href="#store"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] shadow-md shadow-[#E48CA6]/20 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Claim 15% Launch Voucher
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

