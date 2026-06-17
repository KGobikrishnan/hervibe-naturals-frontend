"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";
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
    { label: "About", href: "#about" },
    { label: "Categories", href: "#categories" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Coming Soon", href: "#store" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-8 md:py-5">
      <nav
        className={`mx-auto max-w-7xl rounded-full px-6 py-3 md:px-8 transition-all duration-500 ${
          isScrolled
            ? "bg-white/60 backdrop-blur-xl border border-white/50 shadow-md shadow-[#E48CA6]/5"
            : "bg-transparent border-border-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 md:w-9 md:h-9 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Hervibe Naturals Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-serif text-lg md:text-xl font-bold tracking-wide text-dark-text relative">
              Hervibe <span className="text-[#E48CA6]">Naturals</span>
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#E48CA6] to-[#D4AF37] transition-all duration-300 group-hover:w-full" />
            </span>
          </a>

          {/* Navigation Items (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-sm font-medium text-secondary-text hover:text-dark-text transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#E48CA6] transition-all duration-300 group-hover:w-1/2" />
              </a>
            ))}
          </div>

          {/* CTA / Quick links */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#store"
              className="shine-sweep relative overflow-hidden px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] hover:from-[#d97d98] hover:to-[#f0b1c7] shadow-lg shadow-[#E48CA6]/20 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              Stay Tuned
            </a>
          </div>

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-full hover:bg-white/40 transition-colors text-dark-text"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (Fallback list/dropdown) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 left-4 right-4 z-40 md:hidden glass-panel rounded-3xl p-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-lg font-medium text-dark-text hover:text-[#E48CA6] py-2 border-b border-white/40 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#store"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 text-center py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] shadow-lg shadow-[#E48CA6]/20 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Stay Tuned
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
