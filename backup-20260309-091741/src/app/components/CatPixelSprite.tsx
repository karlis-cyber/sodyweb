import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

/**
 * 8-Direction Cat Sprite Component
 * 
 * Logic:
 * 1. Follows cursor with a slight delay (smooth spring)
 * 2. Direction (8-way) calculated based on movement vector
 * 3. Switches between "Running" and "Sitting" (Idle) states
 * 4. Animates using sprite sheet frames (simulated here via frame offset)
 */

interface CatSpriteProps {
  spriteSheetUrl: string; // URL to the 8-direction sprite sheet
  frameWidth: number;
  frameHeight: number;
  scale?: number;
}

// Direction indices: 0: N, 1: NE, 2: E, 3: SE, 4: S, 5: SW, 6: W, 7: NW
// Assuming sprite sheet layout: 8 rows (one for each direction), X columns (animation frames)

export function CatCursorFollower({ 
  spriteSheetUrl, 
  frameWidth = 80, 
  frameHeight = 80,
  scale = 1.2,
  containerRef
}: CatSpriteProps & { containerRef: React.RefObject<HTMLDivElement> }) {
  const catRef = useRef<HTMLDivElement>(null);
  
  // Mouse position tracking
  const mouseX = useMotionValue(-100); 
  const mouseY = useMotionValue(-100);

  // Smooth springs for the cat movement (Lower stiffness for "chase" delay)
  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const catX = useSpring(mouseX, springConfig);
  const catY = useSpring(mouseY, springConfig);

  // State
  const [direction, setDirection] = useState(4); 
  const [isMoving, setIsMoving] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isInside, setIsInside] = useState(false);

  // Track previous position to calculate movement vector
  const lastPos = useRef({ x: 0, y: 0 });
  const moveTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const padding = 20; 
      
      const inside = (
        e.clientX >= rect.left - padding &&
        e.clientX <= rect.right + padding &&
        e.clientY >= rect.top - padding &&
        e.clientY <= rect.bottom + padding
      );

      setIsInside(inside);

      if (inside) {
        // Offset the cat so it's "chasing" the pointer, not covering it
        // We subtract the cat's center and add a slight offset (e.g., 20px)
        mouseX.set(e.clientX - (frameWidth / 2) - 20);
        mouseY.set(e.clientY - (frameHeight / 2) - 20);

        const dx = e.clientX - lastPos.current.x;
        const dy = e.clientY - lastPos.current.y;
        
        // Threshold for "Moving" state
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          setIsMoving(true);
          
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);
          let dirIndex = Math.round(((angle + 90 + 360) % 360) / 45) % 8;
          setDirection(dirIndex);

          if (moveTimeout.current) clearTimeout(moveTimeout.current);
          moveTimeout.current = setTimeout(() => {
            setIsMoving(false);
          }, 150); // Time until cat "sits down" after mouse stops
        }
      }

      lastPos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (moveTimeout.current) clearTimeout(moveTimeout.current);
    };
  }, [mouseX, mouseY, frameWidth, frameHeight, containerRef]);

  // Animation Frame Loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (isMoving && isInside) {
        setCurrentFrame((prev) => (prev + 1) % 4); 
      } else {
        setCurrentFrame(0); 
      }
    }, 120);
    return () => clearInterval(interval);
  }, [isMoving, isInside]);

  // Map direction index to sprite sheet Y offset
  const spriteOffset = useMemo(() => {
    return {
      x: -(currentFrame * frameWidth),
      y: -(direction * frameHeight)
    };
  }, [currentFrame, direction, frameWidth, frameHeight]);

  if (!isInside) return null;

  return (
    <motion.div
      ref={catRef}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        x: catX,
        y: catY,
        width: frameWidth,
        height: frameHeight,
        zIndex: 9999,
        pointerEvents: "none", // Don't block cursor interactions
        display: "block",
      }}
    >
      <div 
        style={{
          width: frameWidth,
          height: frameHeight,
          background: `url(${spriteSheetUrl})`,
          backgroundPosition: `${spriteOffset.x}px ${spriteOffset.y}px`,
          transform: `scale(${scale})`,
          imageRendering: "pixelated", // Keep the sprite crisp
        }}
      />
    </motion.div>
  );
}
