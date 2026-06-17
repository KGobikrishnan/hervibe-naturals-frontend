"use client";

import React, { useState, useEffect } from "react";
import { Home, Compass, Grid, Sparkles, Bell } from "lucide-react";

export default function MobileNav() {
  const [activeTab, setActiveTab] = useState("home");

  const menuItems = [
    { id: "hero", label: "Home", icon: Home },
    { id: "about", label: "About", icon: Compass },
    { id: "categories", label: "Collections", icon: Grid },
    { id: "ingredients", label: "Actives", icon: Sparkles },
    { id: "store", label: "Notify", icon: Bell },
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
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md md:hidden pointer-events-auto">
      <div className="flex items-center justify-around px-4 py-3 bg-white/70 backdrop-blur-2xl border border-white/60 shadow-lg shadow-[#E48CA6]/10 rounded-2xl">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className="flex flex-col items-center gap-1.5 relative py-1 focus:outline-none transition-all duration-300"
            >
              <div
                className={`p-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-tr from-[#E48CA6]/20 to-[#F7C7D8]/20 text-[#E48CA6] scale-110 shadow-sm"
                    : "text-secondary-text hover:text-dark-text"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] font-medium tracking-wide transition-all duration-300 ${
                  isActive ? "text-dark-text font-bold" : "text-secondary-text opacity-70"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1.5 w-1 h-1 bg-[#E48CA6] rounded-full shadow-sm shadow-[#E48CA6]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
