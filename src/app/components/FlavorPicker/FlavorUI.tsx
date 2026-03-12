// flavor-picker/src/components/FlavorPicker/FlavorUI.tsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlavorData } from "./index";
import { createPortal } from "react-dom";

// --- Modal Component ---
function FlavorModal({
  isOpen,
  onClose,
  flavor,
  type,
}: {
  isOpen: boolean;
  onClose: () => void;
  flavor: FlavorData;
  type: "ingredients" | "nutrition";
}) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const title = type === "ingredients" ? "Ingredient List" : "Nutrition Facts (per 100ml)";

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />

          {/* Modal Card */}
          <motion.div
            className="relative bg-white rounded-[20px] w-full max-w-[480px] max-h-[80vh] overflow-y-auto shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white rounded-t-[20px] flex items-center justify-between px-6 md:px-8 pt-6 pb-4 border-b border-gray-100 z-10">
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: flavor.color }}
                />
                <h3 className="font-primary text-[18px] md:text-[22px] text-black uppercase tracking-[-0.5px] leading-none">
                  {flavor.name}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12M4 4L12 12" stroke="black" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="px-6 md:px-8 py-5 md:py-6">
              <p className="font-primary text-[14px] md:text-[15px] text-black/40 uppercase tracking-wide mb-4 leading-none">
                {title}
              </p>

              {type === "ingredients" && flavor.ingredients && (
                <div className="space-y-4">
                  <p className="font-secondary-regular text-[14px] md:text-[15px] text-black/80 leading-[1.6]">
                    {flavor.ingredients.list}
                  </p>
                  <p className="font-secondary-regular text-[13px] text-black/50 leading-[1.5]">
                    {flavor.ingredients.storage}
                  </p>
                </div>
              )}

              {type === "nutrition" && flavor.nutritionFacts && (
                <div className="space-y-0">
                  {flavor.nutritionFacts.map((row, i) => (
                    <div
                      key={row.nutrient}
                      className={`flex justify-between items-baseline py-2.5 ${i < flavor.nutritionFacts!.length - 1 ? "border-b border-gray-100" : ""
                        }`}
                    >
                      <span
                        className={`font-secondary-regular text-[14px] md:text-[15px] text-black/80 ${row.indent ? "pl-4 text-black/50" : ""
                          }`}
                      >
                        {row.nutrient}
                      </span>
                      <span className="font-secondary-medium text-[14px] md:text-[15px] text-black tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}

                  {/* Labels */}
                  <div className="flex flex-wrap gap-2 pt-5">
                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-800 font-secondary-medium text-[13px] px-3 py-1.5 rounded-full">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
                        <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Zero added sugar
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-800 font-secondary-medium text-[13px] px-3 py-1.5 rounded-full">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
                        <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      No artificial sweeteners
                    </span>
                  </div>

                  {/* Vitamin coverage */}
                  <p className="font-secondary-regular text-[13px] text-black/50 leading-[1.5] pt-4">
                    Covers 50% of the daily recommended dose for vitamins C, E, B1, B2, B3, B5, B6, B7, B9 and B12.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Portal to body so modal is above all stacking contexts
  if (typeof window === "undefined") return null;
  return createPortal(modalContent, document.body);
}

// --- Small link icon SVGs ---
function ListIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M5 4H13M5 8H13M5 12H13M3 4H3.01M3 8H3.01M3 12H3.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <rect x="1" y="1" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 11V8M8 11V5M12 11V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}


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
  const [modalType, setModalType] = useState<"ingredients" | "nutrition" | null>(null);

  const closeModal = useCallback(() => setModalType(null), []);

  return (
    <div className="w-full flex flex-col items-center md:items-start gap-5 md:gap-7 py-0 bg-transparent relative z-10 max-w-[480px] mx-auto md:mx-0">
      {/* Animated flavor content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={flavor.name}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex flex-col items-center md:items-start gap-5 md:gap-7 w-full"
        >
          <div
            className="px-[1.5rem] py-[1rem] rounded-[0.5rem] inline-block transform -rotate-1"
            style={{ backgroundColor: flavor.color }}
          >
            <h3 className="font-primary leading-none not-italic relative shrink-0 text-[32px] md:text-[46px] text-black text-center uppercase tracking-[-1px]">
              {flavor.name}
            </h3>
          </div>

          {flavor.description && (
            <p className="font-secondary-regular leading-[normal] not-italic relative text-[16px] text-black text-center md:text-left tracking-normal md:max-w-[440px] whitespace-pre-wrap">
              {flavor.description}
            </p>
          )}

          {/* Natural Sweetness Indicator */}
          {flavor.sweetness !== undefined && (
            <div className="flex items-center gap-3">
              <span className="font-primary text-[14px] md:text-[16px] text-black uppercase leading-none tracking-[-0.01em]">NATURAL SWEETNESS:</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] rounded-full transition-colors"
                    style={{
                      backgroundColor: level <= flavor.sweetness ? flavor.color : '#E0E0E0',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Ingredient List & Nutrition Facts links */}
          {flavor.ingredients && (
            <div className="flex items-center gap-8 mb-6 md:mb-0">
              <button
                onClick={() => setModalType("ingredients")}
                className="flex items-center gap-1.5 text-black/60 hover:text-black transition-colors cursor-pointer group"
              >
                <ListIcon />
                <span className="font-secondary-medium text-[13px] md:text-[14px] underline underline-offset-2 decoration-black/20 group-hover:decoration-black/60 transition-colors">
                  Ingredient List
                </span>
              </button>
              <button
                onClick={() => setModalType("nutrition")}
                className="flex items-center gap-1.5 text-black/60 hover:text-black transition-colors cursor-pointer group"
              >
                <ChartIcon />
                <span className="font-secondary-medium text-[13px] md:text-[14px] underline underline-offset-2 decoration-black/20 group-hover:decoration-black/60 transition-colors">
                  Nutrition Facts
                </span>
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows - Static, no transition */}
      <div className="hidden md:flex gap-4">
        <button
          onClick={onPrev}
          className="w-[56px] h-[56px] rounded-full bg-black border-2 border-black flex items-center justify-center text-white cursor-pointer pointer-events-auto shadow-md group/prev"
          aria-label="Previous Flavor"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1 transition-transform duration-150 group-hover/prev:-translate-x-[2px]">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={onNext}
          className="w-[56px] h-[56px] rounded-full bg-black border-2 border-black flex items-center justify-center text-white cursor-pointer pointer-events-auto shadow-md group/next"
          aria-label="Next Flavor"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1 transition-transform duration-150 group-hover/next:translate-x-[2px]">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Modal */}
      <FlavorModal
        isOpen={modalType !== null}
        onClose={closeModal}
        flavor={flavor}
        type={modalType || "ingredients"}
      />
    </div>
  );
}

export function FloatingPills() {
  return null;
}
