"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Sparkles, Check, ArrowRight, Gift, Copy, CheckCheck } from "lucide-react";
import confetti from "canvas-confetti";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState({
    days: 45,
    hours: 18,
    minutes: 32,
    seconds: 40,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 45);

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

    // Success
    setIsSubmitted(true);
    
    // Luxury multi-burst confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#E48CA6", "#D4AF37", "#F7C7D8", "#ffffff"],
    });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#E48CA6", "#D4AF37"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#F7C7D8", "#D9C2F0"],
      });
    }, 250);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText("HERVIBE15");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="store" className="relative py-28 md:py-36 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFF1F5]/40 to-[#FFF9F7] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#E48CA6]/15 via-[#D4AF37]/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 md:px-8 w-full relative z-10 text-center">
        
        {/* Title Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#F7C7D8] text-[#E48CA6] mb-6 shadow-sm">
          <Gift className="w-3.5 h-3.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Opening Celebration Privilege</span>
        </div>

        {/* Title */}
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-dark-text mb-6 leading-tight">
          Our Boutique Doors <br />
          <span className="bg-gradient-to-r from-[#E48CA6] via-[#d47a95] to-[#D4AF37] bg-clip-text text-transparent italic">
            Are Opening Soon.
          </span>
        </h2>
        
        <p className="font-sans text-sm sm:text-base text-secondary-text max-w-xl mx-auto mb-12 leading-relaxed">
          We are finalizing our cold-chain formulation batches and luxury unboxing experience. Register below to receive immediate VIP priority access and a 15% inaugural gift voucher.
        </p>

        {/* Golden Countdown Dials */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg mx-auto mb-14">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div
              key={unit}
              className="glass-panel-glow p-5 rounded-3xl border border-white shadow-lg relative overflow-hidden group hover:border-[#E48CA6]/40 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-[#FFF1F5]/40 -z-10" />
              <span className="font-serif text-3xl sm:text-4xl font-bold text-dark-text tracking-tight block">
                {String(value).padStart(2, "0")}
              </span>
              <span className="text-[10px] font-bold text-[#E48CA6] uppercase tracking-widest block mt-1">
                {unit}
              </span>
            </div>
          ))}
        </div>

        {/* Notification form / Voucher Box */}
        <div className="max-w-lg mx-auto">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="relative flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-grow">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your personal email"
                    className="w-full px-6 py-4 rounded-full bg-white/90 backdrop-blur-md border border-[#F7C7D8] focus:border-[#E48CA6] focus:outline-none font-sans text-sm text-dark-text placeholder:text-[#999999] shadow-sm transition-all duration-300"
                  />
                  {error && (
                    <span className="absolute left-6 -bottom-6 text-[10px] text-red-500 font-medium">
                      {error}
                    </span>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="shine-sweep shrink-0 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#E48CA6] via-[#e2839f] to-[#F7C7D8] shadow-lg shadow-[#E48CA6]/25 hover:shadow-xl hover:shadow-[#E48CA6]/35 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Join VIP List
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel-glow p-8 rounded-[2.5rem] border border-emerald-200 text-center flex flex-col items-center justify-center gap-4 shadow-xl"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                  <Check className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="font-serif text-2xl font-bold text-dark-text">You are on the VIP Guest List!</h4>
                  <p className="font-sans text-xs sm:text-sm text-secondary-text mt-1 max-w-sm">
                    We've saved your priority spot. Here is your 15% opening voucher pass:
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-[#F7C7D8] shadow-sm">
                  <span className="font-mono text-sm font-bold text-[#E48CA6] tracking-wider">HERVIBE15</span>
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 hover:bg-[#FFF1F5] rounded-lg text-secondary-text hover:text-dark-text transition-colors flex items-center gap-1 text-xs font-medium"
                  >
                    {copied ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Micro Guarantee footer */}
        <p className="font-sans text-[11px] text-[#999999] mt-6">
          🔒 Zero spam policy. We only send formulation milestones and opening private invitations.
        </p>

      </div>
    </section>
  );
}

