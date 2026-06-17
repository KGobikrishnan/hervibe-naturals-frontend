"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Sparkles, Check, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Calculate target date (90 days from current date for placeholder countdown)
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 75); // 75 days launch target

    const timer = setInterval(() => {
      const difference = +targetDate - +new Date();

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Success flow
    setIsSubmitted(true);
    
    // Luxury confetti blast
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#E48CA6", "#F7C7D8", "#D9C2F0", "#D4AF37"],
    });
  };

  return (
    <section id="store" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-t from-[#FFF1F5]/40 to-transparent">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-gradient from-[#E48CA6]/5 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 md:px-8 w-full relative z-10 text-center">
        
        {/* Title Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-[#F7C7D8] text-[#E48CA6] mb-6 shadow-sm">
          <Bell className="w-3.5 h-3.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Launch Notification</span>
        </div>

        {/* Title */}
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-dark-text mb-6">
          Our Store Is Blossoming
        </h2>
        
        <p className="font-sans text-sm sm:text-base text-secondary-text max-w-lg mx-auto mb-12 leading-relaxed">
          We are carefully crafting an exceptional wellness shopping experience for you. 
          Be the first to know when our collections launch and receive an exclusive 15% opening voucher.
        </p>

        {/* Ticking Countdown */}
        <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-16">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="glass-panel p-4 rounded-2xl border border-white/80 shadow-md">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#E48CA6] block">
                {String(value).padStart(2, "0")}
              </span>
              <span className="text-[9px] font-bold text-secondary-text uppercase tracking-wider block mt-1">
                {unit}
              </span>
            </div>
          ))}
        </div>

        {/* Notification form */}
        <div className="max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-grow">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 rounded-full bg-white/60 backdrop-blur-md border border-[#F7C7D8] focus:border-[#E48CA6] focus:outline-none font-sans text-sm text-dark-text placeholder:text-[#999999] shadow-sm transition-colors duration-300"
                  />
                  {error && (
                    <span className="absolute left-6 -bottom-6 text-[10px] text-red-500 font-medium">
                      {error}
                    </span>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="shine-sweep shrink-0 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] to-[#F7C7D8] shadow-md shadow-[#E48CA6]/20 transition-all duration-300 flex items-center justify-center gap-1.5"
                >
                  Notify Me
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-6 rounded-3xl border border-emerald-100 bg-emerald-50/20 text-center flex flex-col items-center justify-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-dark-text">You are on the list!</h4>
                  <p className="font-sans text-xs text-secondary-text mt-1">
                    We will notify you the second our doors open.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
