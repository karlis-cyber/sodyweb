import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue, useVelocity } from "motion/react";

// Simple black cat silhouette SVG paths for animation frames
const catFrames = [
  // Frame 1: Standing / Legs neutral
  "M4 16C4 16 3 11 8 11H16C21 11 20 16 20 16V20H18V16H6V20H4V16ZM18 11L18 7L16 4L14 7H18ZM2 10L4 8L6 10H2Z M16 11C16 11 17 9 19 9C21 9 22 11 22 11",
  
  // Frame 2: Legs extended (Running A)
  "M4 15C4 15 3 11 8 11H16C21 11 20 15 20 15L23 19H20L19 16H5L4 19H1L4 15ZM18 11L18 7L16 4L14 7H18ZM16 11C16 11 17 9 19 9C21 9 22 11 22 11",
  
  // Frame 3: Legs gathered (Running B)
  "M5 17C5 17 4 12 9 12H15C20 12 19 17 19 17V19H17V17H7V19H5V17ZM18 11L18 7L16 4L14 7H18ZM16 11C16 11 17 9 19 9C21 9 22 11 22 11"
];

// Refined paths for a clearer cat shape
// These are simple abstract representations
const catPathThinking = {
  head: "M16 10C16 7.79086 17.7909 6 20 6C22.2091 6 24 7.79086 24 10C24 12.2091 22.2091 14 20 14C17.7909 14 16 12.2091 16 10Z",
  ears: "M17 7L16 3L19 5M21 5L24 3L23 7",
  body: "M8 10H18C19.1046 10 20 10.8954 20 12V18H8V10Z", // Boxy body
  tail: "M8 12C6 12 4 11 4 9C4 7 6 6 8 6"
};

// Let's use a simpler set of paths for the sprite frames
// We'll treat the viewbox as 0 0 32 32
const spriteFrames = [
  // Frame 0: Idle
  <g key="f0">
    <path d="M7 14h14c2 0 3 2 3 5v3h-3v-3h-10v3h-3v-3c0-3 1-5 3-5z" fill="black"/> {/* Body */}
    <path d="M21 14l-1-4l3-2l3 2l-1 4z" fill="black"/> {/* Head */}
    <path d="M4 14c-2 0-3-2-3-5s2-3 4-2" stroke="black" strokeWidth="2" fill="none"/> {/* Tail */}
  </g>,
  
  // Frame 1: Run (Legs Out)
  <g key="f1">
    <path d="M7 15h14c2 0 3 2 3 5l2 3h-3l-1-3h-10l-1 3h-3l2-3c0-3 1-5 3-5z" fill="black"/>
    <path d="M21 15l-1-4l3-2l3 2l-1 4z" fill="black"/>
    <path d="M4 15c-2 0-3-2-3-5s2-3 4-2" stroke="black" strokeWidth="2" fill="none"/>
  </g>,

  // Frame 2: Run (Legs In)
  <g key="f2">
     <path d="M7 13h14c2 0 3 2 3 5l-1 3h-3l1-3h-10l1 3h-3l-1-3c0-3 1-5 3-5z" fill="black"/>
     <path d="M21 13l-1-4l3-2l3 2l-1 4z" fill="black"/>
     <path d="M4 13c-2 0-3-2-3-5s2-3 4-2" stroke="black" strokeWidth="2" fill="none"/>
  </g>
];

function CatSprite({ isMoving }: { isMoving: boolean }) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (!isMoving) {
      setFrameIndex(0);
      return;
    }
    
    // Cycle frames 1 and 2 for running
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev === 1 ? 2 : 1));
    }, 150);
    
    return () => clearInterval(interval);
  }, [isMoving]);

  return (
    <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible">
      {spriteFrames[frameIndex]}
    </svg>
  );
}

export function CatCursorAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for tracking cursor
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring physics for smooth "chasing"
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);
  
  // State
  const [isVisible, setIsVisible] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const [isMoving, setIsMoving] = useState(false);

  // Velocity check to toggle idle/running state
  const xVelocity = useVelocity(x);
  const yVelocity = useVelocity(y);

  useEffect(() => {
    // Check velocity to set moving state
    const unsubscribeX = xVelocity.on("change", (latest) => {
      checkMoving();
    });
    const unsubscribeY = yVelocity.on("change", (latest) => {
        checkMoving();
    });

    const checkMoving = () => {
        const vel = Math.sqrt(xVelocity.get() ** 2 + yVelocity.get() ** 2);
        setIsMoving(vel > 10); // Threshold for movement
    };

    return () => {
        unsubscribeX();
        unsubscribeY();
    };
  }, [xVelocity, yVelocity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    // Attach listeners to the parent element to capture events
    // even though the container itself has pointer-events-none (to allow clicking through)
    const parent = container.parentElement;
    if (!parent) return;

    // Ensure parent has relative positioning for correct coordinate calculation
    const existingPosition = window.getComputedStyle(parent).position;
    if (existingPosition === 'static') {
        parent.style.position = 'relative';
    }

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const relativeY = e.clientY - rect.top;
      
      // Face direction of movement
      if (relativeX > mouseX.get()) setFacingRight(true);
      if (relativeX < mouseX.get()) setFacingRight(false);

      mouseX.set(relativeX);
      mouseY.set(relativeY);
    };

    parent.addEventListener("mouseenter", handleMouseEnter);
    parent.addEventListener("mouseleave", handleMouseLeave);
    parent.addEventListener("mousemove", handleMouseMove);

    return () => {
      parent.removeEventListener("mouseenter", handleMouseEnter);
      parent.removeEventListener("mouseleave", handleMouseLeave);
      parent.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Visual Border Layer (Preserving original styling) */}
      <div 
        ref={containerRef}
        aria-hidden="true" 
        className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[15px] z-10" 
      />

      {/* Cat Animation Layer */}
      {isVisible && (
        <motion.div
          className="absolute z-20 pointer-events-none"
          style={{ 
            x, 
            y,
            left: -24, // Center the 48px sprite
            top: -24 
          }}
        >
          <div 
            className="w-12 h-12"
            style={{ 
              transform: `scaleX(${facingRight ? 1 : -1})`,
              transition: 'transform 0.1s' 
            }}
          >
            <CatSprite isMoving={isMoving} />
          </div>
        </motion.div>
      )}
    </>
  );
}
