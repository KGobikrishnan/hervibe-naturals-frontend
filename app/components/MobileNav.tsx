"use client";

import React, { useState, useEffect } from "react";
import { Home, Compass, Grid, Sparkles, Gift } from "lucide-react";

export default function MobileNav() {
  const [activeTab, setActiveTab] = useState("hero");

  const menuItems = [
    { id: "hero", label: "Home", icon: Home },
    { id: "about", label: "Story", icon: Compass },
    { id: "categories", label: "Portfolios", icon: Grid },
    { id: "ingredients", label: "Actives", icon: Sparkles },
    { id: "store", label: "VIP Pass", icon: Gift },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    menuItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm md:hidden pointer-events-auto">
      <div className="flex items-center justify-around px-3 py-2.5 bg-white/85 backdrop-blur-2xl border border-white shadow-2xl shadow-[#E48CA6]/20 rounded-full">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className="flex flex-col items-center gap-1 relative py-1 px-2 focus:outline-none transition-all duration-300"
            >
              <div
                className={`p-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-tr from-[#E48CA6] to-[#F7C7D8] text-white scale-110 shadow-md shadow-[#E48CA6]/30"
                    : "text-secondary-text hover:text-dark-text"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span
                className={`text-[9px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive ? "text-dark-text font-bold scale-105" : "text-secondary-text opacity-70"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

