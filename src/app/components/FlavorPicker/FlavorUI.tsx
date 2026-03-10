// flavor-picker/src/components/FlavorPicker/FlavorUI.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { FlavorData } from "./index";

export function FlavorUI() {
  // Deprecated - we moved arrows into FlavorDetails to match the side-by-side layout
  return null;
}

export function FlavorDetails({ 
  flavor,
  onNext,
  onPrev
}: { 
  flavor: FlavorData;
  onNext: () => void;
  onPrev: () => void;
}) {
  const pills = [
    "NO ARTIFICIAL SWEETENERS",
    "NO ADDED SUGAR",
    "NO JITTERS",
    "NO PRESERVATIVES"
  ];

  return (
    <motion.div 
      key={flavor.name}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full flex flex-col items-center md:items-start gap-5 md:gap-7 py-0 bg-transparent relative z-10 max-w-[480px] mx-auto md:mx-0"
    >
      <div 
        className="px-[25px] py-[10px] md:px-[30px] md:py-[12px] rounded-[15px] inline-block shadow-lg transform -rotate-1"
        style={{ backgroundColor: flavor.color }}
      >
        <h3 className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[32px] md:text-[46px] text-black text-center uppercase tracking-[-1px]">
          {flavor.name}
        </h3>
      </div>

      {flavor.description && (
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative text-[20px] text-white text-center md:text-left tracking-[-0.8px] md:max-w-[440px] whitespace-pre-wrap">
          {flavor.description}
        </p>
      )}

      {/* Benefits Grid */}
      <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-3 max-w-[480px] px-6 md:px-0">
        {pills.map((pill) => (
          <div 
            key={pill}
            className="bg-[#414141] px-4 py-2 md:px-5 md:py-2.5 rounded-full shadow-sm border-none outline-none"
          >
            <span className="font-['Decalotype:Bold',sans-serif] text-white/90 text-[13px] md:text-[16px] uppercase tracking-[-0.01em] leading-none block pt-[1px]">
              {pill}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6 md:gap-8 items-center md:items-start w-full">
        {/* Navigation Arrows - Hidden on mobile as they are now in the 3D scene */}
        <div className="hidden md:flex gap-4">
          <button 
            onClick={onPrev}
            className="w-[56px] h-[56px] rounded-full bg-white border-2 border-transparent flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-white transition-all pointer-events-auto shadow-md"
            aria-label="Previous Flavor"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            onClick={onNext}
            className="w-[56px] h-[56px] rounded-full bg-white border-2 border-transparent flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-white transition-all pointer-events-auto shadow-md"
            aria-label="Next Flavor"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function FloatingPills() {
  return null;
}
