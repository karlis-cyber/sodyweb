// flavor-picker/src/components/FlavorPicker/index.tsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { FlavorUI, FlavorDetails, FloatingPills } from "./FlavorUI";
export { FlavorDetails } from "./FlavorUI";
import { FlavorScene } from "./FlavorScene";

// ... FlavorData type
export interface FlavorData {
  name: string;
  price: string;
  description: string;
  model_url: string;
  color: string;
  label_url: string;
  metallic_url: string;
  roughness_url: string;
  sweetness: number;
  ingredients?: {
    list: string;
    storage: string;
  };
  nutritionFacts?: { nutrient: string; value: string; indent?: boolean }[];
}

interface FlavorPickerProps {
  flavors: FlavorData[];
  className?: string;
  style?: React.CSSProperties;
  onFlavorChange?: (index: number) => void;
}

export function FlavorPickerSection({ flavors, className = "bg-dark-100", style, onFlavorChange }: FlavorPickerProps) {
  const [currentFlavor, setCurrentFlavor] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const flavorCount = flavors.length > 0 ? flavors.length : 1;

  const triggerTransition = useCallback((newIndex: number) => {
    if (isChanging) return;
    setIsChanging(true);
    setCurrentFlavor(newIndex);
    onFlavorChange?.(newIndex);

    // Duration matches the quick spin animation
    setTimeout(() => {
      setIsChanging(false);
    }, 800);
  }, [isChanging, onFlavorChange]);

  const nextFlavor = useCallback(() => {
    triggerTransition((currentFlavor + 1) % flavorCount);
  }, [currentFlavor, flavorCount, triggerTransition]);

  const prevFlavor = useCallback(() => {
    triggerTransition((currentFlavor - 1 + flavorCount) % flavorCount);
  }, [currentFlavor, flavorCount, triggerTransition]);

  const setFlavor = useCallback((index: number) => {
    if (index === currentFlavor) return;
    triggerTransition(index);
  }, [currentFlavor, triggerTransition]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextFlavor();
      if (e.key === "ArrowLeft") prevFlavor();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextFlavor, prevFlavor]);

  if (!flavors || flavors.length === 0) return null;

  return (
    <section className={`relative w-full flex flex-col md:flex-row items-center justify-center max-w-[1400px] mx-auto py-0 gap-0 md:gap-8 ${className}`} style={style}>
      {/* 3D Scene Layer (Left side on desktop) */}
      <div className="relative w-full md:w-[60%] flex items-center justify-center p-0 md:p-4">
        <FlavorScene
          flavorIndex={currentFlavor}
          flavors={flavors}
          isChanging={isChanging}
          onNext={nextFlavor}
          onPrev={prevFlavor}
        />
      </div>

      {/* Narrative Layer (Right side on desktop) */}
      <div className="w-full md:w-[40%] flex justify-center md:justify-start px-4 md:px-0 mt-0 md:mt-0">
        <FlavorDetails
          flavor={flavors[currentFlavor]}
          onNext={nextFlavor}
          onPrev={prevFlavor}
        />
      </div>
    </section>
  );
}
