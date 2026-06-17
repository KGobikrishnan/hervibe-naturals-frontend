"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  rotation: number;
  borderRadius: string;
}

export default function FloatingBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate organic particles on mount (avoid SSR mismatch)
    const generated: Particle[] = Array.from({ length: 25 }).map((_, idx) => {
      const isPetal = idx % 2 === 0;
      const isGold = idx % 5 === 0;
      let color = "rgba(247, 199, 216, 0.4)"; // Soft pink
      if (isGold) color = "rgba(212, 175, 55, 0.35)"; // Champagne gold
      else if (!isPetal) color = "rgba(217, 194, 240, 0.45)"; // Lavender

      return {
        id: idx,
        x: Math.random() * 100, // percentage width
        y: Math.random() * 100, // percentage height
        size: Math.random() * 18 + 6, // 6px to 24px
        color,
        duration: Math.random() * 25 + 15, // 15s to 40s
        delay: Math.random() * -20, // Start mid-animation
        rotation: Math.random() * 360,
        borderRadius: isPetal ? "60% 40% 70% 30% / 50% 60% 40% 50%" : "50%", // Petal-like organic shape vs dot
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none select-none bg-[#FFF9F7]">
      {/* Soft Ambient Mesh Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-[#F7C7D8]/25 to-[#D9C2F0]/20 blur-[100px] animate-ambient-1 opacity-75" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-[#FFF1F5]/80 to-[#D9C2F0]/25 blur-[120px] animate-ambient-2 opacity-85" />
      <div className="absolute top-[40%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-l from-[#D4AF37]/8 to-[#F7C7D8]/10 blur-[90px] animate-ambient-3 opacity-60" />
      <div className="absolute bottom-[30%] left-[5%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr from-[#FFF1F5] to-[#E48CA6]/5 blur-[100px] animate-ambient-1 opacity-80" />

      {/* Floating Organic Petals and Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.borderRadius,
            transform: `rotate(${p.rotation}deg)`,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: ["0vh", "-110vh"],
            x: ["0vw", `${Math.sin(p.id) * 8}vw`],
            rotate: [p.rotation, p.rotation + 360],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
