import svgPaths from "./svg-uyofz9rk2p";
import imgImage200 from "../assets/a8b5177e6963d95a2a6a08336b3f9335c96f5e08.png";
import imgDecorativeCatElement from "../assets/724dcae147ed28b987341d3b52d8dd6a7eeecf25.png";
import imgCatSpriteSheet from "../assets/cat-sprite-sheet.png";
import imgSodyStacked from "../assets/SODY_STACKED.svg";
import imgSodyHead from "../assets/SODY_HEAD.svg";

import { motion, useScroll, useTransform, useVelocity, useAnimationFrame, useSpring, useMotionValue, useMotionValueEvent } from "motion/react";
import { Link } from "react-router-dom";
import { trackEvent } from "../app/analytics";
import { useInView } from "react-intersection-observer";
import { CatCursorAnimation } from "../app/components/CatCursorAnimation";
import { CatCursorFollower } from "../app/components/CatPixelSprite";
import { FlavorDetails } from "../app/components/FlavorPicker";
import { FlavorScene } from "../app/components/FlavorPicker/FlavorScene";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import React, { useRef, useMemo, useState, useCallback, useEffect } from "react";

const PREMIUM_EASE = [0.21, 0.47, 0.32, 0.98] as const;

function FadeInView({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.8,
        ease: PREMIUM_EASE // Custom cubic-bezier for premium feel
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const SHARED_NUTRITION = [
  { nutrient: "Energy", value: "78 kJ / 19 kcal" },
  { nutrient: "Fat", value: "0 g" },
  { nutrient: "of which saturates", value: "0 g", indent: true },
  { nutrient: "Carbohydrate", value: "5.5 g" },
  { nutrient: "of which sugars", value: "3.9 g", indent: true },
  { nutrient: "Fibre", value: "1.6 g" },
  { nutrient: "Protein", value: "0 g" },
  { nutrient: "Salt", value: "0.1 g" },
];

const MANGO_NUTRITION = [
  { nutrient: "Energy", value: "78 kJ / 19 kcal" },
  { nutrient: "Fat", value: "0 g" },
  { nutrient: "of which saturates", value: "0 g", indent: true },
  { nutrient: "Carbohydrate", value: "5.6 g" },
  { nutrient: "of which sugars", value: "3.9 g", indent: true },
  { nutrient: "Fibre", value: "1.7 g" },
  { nutrient: "Protein", value: "0 g" },
  { nutrient: "Salt", value: "0.1 g" },
];

const MOCK_FLAVORS = [
  {
    name: "YUZU BURST",
    price: "$2.99",
    description: "Sophisticated and crisp. A refreshing dose of yuzu with a hint of juniper. Shakes you up and keeps you moving.",
    model_url: "/models/3D-CAN.glb",
    color: "#E4ED20",
    label_url: "/textures/yuzu_base.webp",
    metallic_url: "/textures/yuzu_metallic.webp",
    roughness_url: "/textures/yuzu_roughness.webp",
    sweetness: 1,
    ingredients: {
      list: "Water, pear juice, yuzu juice (2%), dietary fibre (polydextrose, fibre of plant origin: soluble maize fibre, chicory fibre), lemon juice, lime juice, apple cider vinegar, sea salt, Lion\u2019s Mane mushroom extract, green tea extract, Guayusa extract, matcha powder, vitamin blend (vitamin E (1.82 mg), thiamine (0.17 mg), riboflavin (0.21 mg), niacin (2.42 mg), pantothenic acid (0.91 mg), vitamin B6 (0.21 mg), biotin (7.6 \u00B5g), folic acid (30 \u00B5g), vitamin B12 (0.38 \u00B5g), vitamin C (12.1 mg)), carbon dioxide.",
      storage: "Store at: +2\u00B0C..+25\u00B0C."
    },
    nutritionFacts: SHARED_NUTRITION
  },
  {
    name: "PASSION FLOW",
    price: "$2.99",
    description: "The crowd pleaser. An exotic burst of passion fruit that's perfectly tart and tangy for your daily shenanigans.",
    model_url: "/models/3D-CAN.glb",
    color: "#CA80D9",
    label_url: "/textures/passion_base.webp",
    metallic_url: "/textures/passion_metallic.webp",
    roughness_url: "/textures/passion_roughness.webp",
    sweetness: 2,
    ingredients: {
      list: "Water, pear juice, passion fruit juice (4%), dietary fibre (polydextrose, fibre of plant origin: soluble maize fibre, chicory fibre), apple cider vinegar, sea salt, Lion\u2019s Mane mushroom extract, green tea extract, Guayusa extract, matcha powder, lemongrass, vitamin blend (vitamin E (1.82 mg), thiamine (0.17 mg), riboflavin (0.21 mg), niacin (2.42 mg), pantothenic acid (0.91 mg), vitamin B6 (0.21 mg), biotin (7.6 \u00B5g), folic acid (30 \u00B5g), vitamin B12 (0.38 \u00B5g), vitamin C (12.1 mg)), carbon dioxide.",
      storage: "Store at: +2\u00B0C..+25\u00B0C."
    },
    nutritionFacts: SHARED_NUTRITION
  },
  {
    name: "MANGO DASH",
    price: "$2.99",
    description: "A guilt-free treat. Tropical mango blast with perfectly balanced sweetness for a sustained, happy lift.",
    model_url: "/models/3D-CAN.glb",
    color: "#FFBB12",
    label_url: "/textures/mango_base.webp",
    metallic_url: "/textures/mango_metallic.webp",
    roughness_url: "/textures/mango_roughness.webp",
    sweetness: 3,
    ingredients: {
      list: "Water, pear juice, mango puree (6%), dietary fibre (polydextrose, fibre of plant origin: soluble maize fibre, chicory fibre), apple cider vinegar, sea salt, Lion\u2019s Mane mushroom extract, green tea extract, Guayusa extract, matcha powder, vitamin blend (vitamin E (1.82 mg), thiamine (0.17 mg), riboflavin (0.21 mg), niacin (2.42 mg), pantothenic acid (0.91 mg), vitamin B6 (0.21 mg), biotin (7.6 \u00B5g), folic acid (30 \u00B5g), vitamin B12 (0.38 \u00B5g), vitamin C (12.1 mg)), carbon dioxide.",
      storage: "Store at: +2\u00B0C..+25\u00B0C."
    },
    nutritionFacts: MANGO_NUTRITION
  }
];


function NavBarItemsWrap() {
  const { scrollYProgress } = useScroll();
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const smoothRotation = useSpring(rotation, { stiffness: 100, damping: 30 });

  return (
    <div className="flex items-center" data-name="nav-bar-items-wrap">
      <motion.img
        style={{ rotate: smoothRotation }}
        src={imgSodyHead}
        alt="Sody"
        className="w-[84px] h-auto md:w-[100px] object-contain"
      />
    </div>
  );
}

function MainButton({ inverted }: { inverted: boolean }) {
  const [tapped, setTapped] = useState(false);

  return (
    <div
      className={`cursor-pointer group content-stretch flex items-center justify-center px-6 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0 transition-colors duration-300 ${inverted ? 'bg-white' : 'bg-black'}`}
      data-name="main-button"
      onClick={() => {
        trackEvent('click', { link_id: 'sody_store', location: 'nav_bar' });
        setTapped((v) => !v);
      }}
      onMouseLeave={() => setTapped(false)}
    >
      <p className={`font-primary leading-none not-italic relative shrink-0 text-[16px] text-center tracking-[-0.2px] uppercase transition-all duration-300 group-hover:scale-95 ${inverted ? 'text-black' : 'text-white'}`}>SODY STORE</p>
      <div className={`absolute -bottom-12 left-1/2 -translate-x-1/2 transition-opacity duration-150 pointer-events-none ${tapped ? 'opacity-100' : 'opacity-0 md:group-hover:opacity-100'}`}>
        <div className="relative bg-[#FFBB12] text-black text-[16px] font-primary px-3 py-1.5 rounded-lg whitespace-nowrap tracking-wide">
          VERY SOON™
          <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-[#FFBB12]" />
        </div>
      </div>
    </div>
  );
}

function HeroNewsletter() {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const url = form.action;

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });
      setStatus('success');
      trackEvent('generate_lead', { method: 'newsletter', location: 'hero' });
    } catch (error) {
      console.error('Error!', error);
      setStatus('error');
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-[600px] px-8 md:px-6 relative z-[200]">
      <CountUpTimer />
      <div className="flex flex-col text-center">
        <p className="font-secondary-regular leading-[1.4] text-[16px] md:text-[16px] text-black tracking-normal">
          The fuel behind the{' '}
          <a
            href="https://www.findsody.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click', { link_id: 'sody_search_party', link_url: 'https://findsody.com', location: 'hero' })}
            className="underline decoration-1 underline-offset-4 font-bold transition-all duration-300 hover:text-white"
          >
            Sody Search Party
          </a>{' '}
          is now yours (almost). <br className="hidden md:block" />
          <span className="font-semibold">Drop your e-mail to get on the first batch.</span>
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        action="https://script.google.com/macros/s/AKfycbwqVpVEtYb8X7-PxVWWKnnJot_XrBkevxwnuqp1rKvzDMPZ7029kvM2wz7XnE2pNoieoQ/exec"
        method="POST"
        className="flex flex-col items-center gap-4 w-full justify-center"
      >
        <div aria-live="polite" className={`relative isolate w-full max-w-[400px] overflow-hidden rounded-full transition-colors duration-500 ease-out ${status === 'success' ? 'bg-black' : 'bg-white'}`}>
          <div className={`absolute inset-0 bg-black pointer-events-none z-0 transition-opacity duration-500 ${status === 'loading' ? 'opacity-100 animate-liquid' : 'opacity-0'}`} />
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
            title="Please enter a valid email address with a domain (e.g., .com)"
            disabled={status === 'loading' || status === 'success'}
            placeholder={status === 'loading' ? "Sending..." : "meow@sodysodas.com"}
            className={`relative z-10 w-full h-[56px] border-none bg-transparent rounded-full px-8 py-4 font-secondary-regular text-[16px] md:text-[16px] tracking-normal text-left focus:outline-none focus:ring-2 transition-colors duration-500 ${status === 'success' ? 'text-[#e5ef19] placeholder-[#e5ef19]/50 opacity-100' :
              status === 'loading' ? 'text-white placeholder-white opacity-100' :
                'text-black placeholder-black/30 focus:ring-black/10 disabled:opacity-100'
              }`}
          />
          <button
            type="submit"
            aria-label="Submit newsletter form"
            disabled={status === 'loading' || status === 'success'}
            className={`absolute right-[6px] top-1/2 -translate-y-1/2 cursor-pointer group/arrow flex items-center justify-center w-[44px] h-[44px] rounded-full shrink-0 border-none z-10 transition-colors duration-500 ${status === 'success' ? 'bg-[#e5ef19] text-black opacity-100' : status === 'loading' ? 'bg-transparent text-white opacity-100' : 'bg-black disabled:bg-neutral-600'}`}
          >
            {status === 'loading' ? (
              <span className="text-inherit text-[12px]">...</span>
            ) : status === 'success' ? (
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-150 group-hover/arrow:translate-x-[2px]">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
        <p className="font-secondary-regular text-[12px] text-black/40 text-center max-w-[400px]">
          {/* By submitting this form, you agree to receive future updates about Sody. You can unsubscribe at any time. */}
        </p>
      </form>
    </div>
  );
}

const NavInvertedContext = React.createContext(false);

function NavInvertedProvider({ children }: { children: React.ReactNode }) {
  const [inverted, setInverted] = React.useState(false);

  React.useEffect(() => {
    const darkSelectors = '[data-nav-dark]';
    const targets = document.querySelectorAll(darkSelectors);
    if (targets.length === 0) return;

    const activeSet = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSet.add(entry.target);
          } else {
            activeSet.delete(entry.target);
          }
        });
        setInverted(activeSet.size > 0);
      },
      {
        rootMargin: '0px 0px -95% 0px',
        threshold: 0,
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <NavInvertedContext.Provider value={inverted}>
      {children}
    </NavInvertedContext.Provider>
  );
}

function useNavInverted() {
  return React.useContext(NavInvertedContext);
}

function NavBar() {
  const inverted = useNavInverted();

  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full pointer-events-auto" data-name="nav-bar">
      <NavBarItemsWrap />
      <MainButton inverted={inverted} />
    </div>
  );
}

function Group4() {
  const inverted = useNavInverted();
  return (
    <div className="h-auto aspect-[1322.75/351] relative shrink-0 w-full max-w-none">
      <svg className="absolute block size-full" fill="none" viewBox="0 0 1322.75 351" preserveAspectRatio="xMidYMax meet">
        <g id="Group 57" className="transition-[fill] duration-300" fill={inverted ? 'white' : 'black'}>
          <path d={svgPaths.p2b1c5a00} id="Vector" />
          <path d={svgPaths.p30671800} id="Vector_2" />
          <path
            d={svgPaths.p7febf80}
            id="Vector_29"
            className="pointer-events-auto cursor-default"
          />
          <path d={svgPaths.p2468b000} id="Vector_30" />
        </g>
      </svg>
    </div>
  );
}

function AboveFoldSection() {
  const { scrollY } = useScroll();
  const [windowSize, setWindowSize] = React.useState(() => ({
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
    w: typeof window !== 'undefined' ? window.innerWidth : 1200
  }));

  React.useEffect(() => {
    let timeoutId: number;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setWindowSize(prev => {
          // Ignore height-only changes on mobile (e.g. browser UI hiding) to prevent layout jumps
          if (window.innerWidth < 768 && window.innerWidth === prev.w) {
            return prev;
          }
          return { h: window.innerHeight, w: window.innerWidth };
        });
      }, 100);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  const logoHeight = (351 / 1322) * (windowSize.w * 0.9);
  // The logo starts at the bottom of 100vh, minus the bottom padding (100px)
  const logoInitialTop = windowSize.h - logoHeight - 100;

  // To eliminate the glitch, we keep the logo FIXED from the very beginning.
  // We just animate its 'top' property to match the scroll until it hits the target.
  const NAVBAR_TOP = 30;
  const AT_TOP_THRESHOLD = logoInitialTop - NAVBAR_TOP;
  // Increase SHRINK_DURATION to slow down the transition (from 400 to 600px of scroll)
  const SHRINK_DURATION = 600;
  const SHRINK_END = AT_TOP_THRESHOLD + SHRINK_DURATION;

  // 1. Position: ALWAYS fixed to avoid layout state switching
  // 2. Y-Position:
  //    - Starts at logoInitialTop.
  //    - Subtends with scrollY so it looks relative.
  //    - Limits at NAVBAR_TOP.
  const top = useTransform(scrollY, [0, AT_TOP_THRESHOLD], [logoInitialTop, NAVBAR_TOP], { clamp: true });

  // 3. Size:
  // Apply a Quad Outr Ease (starts fast, slows down at end) for a more snappy docking feel
  // Increase SHRINK_DURATION to allow more space for the "delay" feel at the end.
  const FINAL_WIDTH = 150;
  const logoWidthTranslate = useTransform(
    scrollY,
    [AT_TOP_THRESHOLD, SHRINK_END],
    [windowSize.w * 0.9, FINAL_WIDTH],
    {
      clamp: true,
      ease: (v) => 1 - (1 - v) * (1 - v)
    }
  );

  const isMobile = windowSize.w < 768;
  const logoWidth = isMobile ? (windowSize.w * 0.7) : logoWidthTranslate;
  const logoTop = isMobile ? "50%" : top;

  return (
    <div className="bg-[#e5ef19] relative shrink-0 w-full h-svh md:h-screen flex flex-col items-center justify-center md:justify-start pt-0 md:pt-[10vh]" data-name="above-fold-section">
      {/* Background/Navbar wrapper */}
      <div className="fixed top-0 left-0 w-full p-6 md:p-8 lg:px-[60px] lg:py-[15px] z-[9999] pointer-events-none">
        <NavBar />
      </div>

      {/* Newsletter Content in the First Section */}
      <HeroNewsletter />

      {/* The Animated Logo (Fixed from start to end) */}
      <motion.div
        style={{
          position: isMobile ? "absolute" : ("fixed" as any),
          top: isMobile ? "auto" : logoTop,
          bottom: isMobile ? "58px" : "auto",
          left: "50%",
          x: "-50%",
          y: 0,
          width: isMobile ? "90%" : logoWidth,
          transformOrigin: isMobile ? "center" : "top center",
          zIndex: 100,
          willChange: "top, width"
        }}
        className="flex justify-center pointer-events-none"
      >
        <div className="w-full h-full flex items-center justify-center">
          <Group4 />
        </div>
      </motion.div>
    </div>
  );
}

function ScrollingBar() {
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const baseVelocity = -1; // Base slow scroll speed
  const x = useRef(0);

  useAnimationFrame((t, delta) => {
    let moveBy = baseVelocity * (delta / 1000);

    /**
     * This is what causes the velocity mapping to the scroll direction
     * and adds the speed of the scroll to the base velocity
     */
    moveBy += moveBy * velocityFactor.get();

    x.current += moveBy;

    // We use a simplified wrapping logic since it's a long continuous bar
    if (x.current <= -100) {
      x.current = 0;
    } else if (x.current > 0) {
      x.current = -100;
    }
  });

  const xPercentage = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  // Combining the frame-based x and the scroll-based factor
  const animatedX = useSpring(0);

  // Alternative: Using a more standard Motion pattern for "infinite" scroll with velocity
  return (
    <div className="relative w-full h-[60px] md:h-[81px] z-[100] -mt-8 md:-mt-12" data-name="scrolling-bar">
      <div className="overflow-hidden flex flex-nowrap h-[60px] md:h-[81px] bg-black -rotate-[1.5deg]">
        <ParallaxText baseVelocity={-2}>
          <div className="flex items-center">
            <p className="font-primary text-[32px] md:text-[48px] text-white uppercase px-5 -mt-1 md:-mt-2 leading-none">FUNCTIONAL SODA FOR CLARITY & CALM ENERGY</p>
            <div className="flex items-center justify-center">
              <img src={imgImage200} alt="" width={90} height={90} aria-hidden="true" className="w-[60px] md:w-[90px] flex-shrink-0" />
            </div>
          </div>
        </ParallaxText>
      </div>
    </div>
  );
}

interface ParallaxProps {
  children: string | React.ReactNode;
  baseVelocity: number;
}

function ParallaxText({ children, baseVelocity = 100 }: ParallaxProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 60,
    stiffness: 100
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 10], {
    clamp: false
  });

  /**
   * This is a magic wrapping for the length of the text - we want to wrap it
   * once it's scrolled 25% because we duplicate it 4 times.
   */
  const x = useTransform(baseX, (v: number) => `${(v % 25) - 25}%`);

  useAnimationFrame((t, delta) => {
    // moveBy is now halved again (0.15 instead of 0.3 multiplier)
    let moveBy = -0.15 * baseVelocity * (delta / 1000);

    /**
     * This is what causes the velocity mapping to the scroll direction
     * and adds the speed of the scroll to the base velocity.
     * Math.abs ensures we only add speed, never reverse direction.
     */
    const velocity = Math.abs(velocityFactor.get());

    moveBy += moveBy * velocity;

    baseX.set(baseX.get() + moveBy);
  });

  /**
   * The number of times to repeat the child text should be enough to efficiently
   * fill the duplicate space that we're scrolling through.
   */
  return (
    <div className="flex whitespace-nowrap flex-nowrap h-full items-center">
      <motion.div className="flex whitespace-nowrap flex-nowrap h-full items-center" style={{ x }}>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
      </motion.div>
    </div>
  );
}

function Button() {
  const scrollToFlavors = () => {
    const element = document.querySelector('[data-name="section-2"]');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      onClick={scrollToFlavors}
      className="bg-black content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0 z-50 cursor-pointer group"
      data-name="button-1"
    >
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.2px] uppercase transition-transform duration-150 group-hover:scale-95">explore flavors</p>
    </div>
  );
}


function TimerTooltip() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative flex items-center translate-y-[3px] md:translate-y-[3px]"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] rounded-full border-[1.5px] border-black/30 flex items-center justify-center cursor-pointer hover:border-black/60 transition-colors"
        aria-label="What is this counter?"
      >
        <span className="font-secondary-medium text-[11px] md:text-[13px] text-black/40 leading-none select-none">?</span>
      </button>

      {open && (
        <>
          {/* Mobile: above the icon */}
          <div className="md:hidden absolute left-0 bottom-full mb-2 w-[220px] bg-white rounded-[8px] px-3 py-2.5 shadow-lg z-50 pointer-events-none">
            <p className="font-secondary-regular text-[12px] leading-[1.5] text-black/80">
              A reverse countdown? Yes. We're counting how long it takes us to launch the store. Shame we don't get paid by the hour.
            </p>
            <div className="absolute left-[8px] -bottom-[5px] w-[10px] h-[10px] bg-white rotate-45" />
          </div>
          {/* Desktop: to the left of the icon */}
          <div className="hidden md:block absolute right-full mr-2 top-1/2 -translate-y-1/2 w-[220px] bg-white rounded-[8px] px-3 py-2.5 shadow-lg z-50 pointer-events-none">
            <p className="font-secondary-regular text-[12px] leading-[1.5] text-black/80">
              A reverse countdown? Yes. We're counting how long it takes us to launch the store. Shame we don't get paid by the hour.
            </p>
            <div className="absolute top-1/2 -translate-y-1/2 -right-[5px] w-[10px] h-[10px] bg-white rotate-45" />
          </div>
        </>
      )}
    </div>
  );
}

function CountUpTimer() {
  const startDate = new Date("2026-03-12T09:00:00+02:00").getTime();
  const [timePassed, setTimePassed] = React.useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date().getTime();
      const difference = now - startDate;

      if (difference > 0) {
        setTimePassed({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimePassed({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center relative w-full">
      <div className="relative flex items-center gap-2">
        <TimerTooltip />
        <div className="justify-center font-primary text-[36px] md:text-[40px] text-black tracking-[1px] leading-none flex items-center whitespace-nowrap">
          {(() => {
            const timeStr = `${String(timePassed.days).padStart(2, '0')}:${String(timePassed.hours).padStart(2, '0')}:${String(timePassed.minutes).padStart(2, '0')}:${String(timePassed.seconds).padStart(2, '0')}`;
            return timeStr.split('').map((char, index) => (
              <span key={index} className={char === ':' ? 'text-center w-[10px] md:w-[12px]' : 'inline-block text-center w-[20px] md:w-[23px]'}>
                {char}
              </span>
            ));
          })()}
        </div>
        {/* Invisible counterbalance so timer stays visually centered */}
        <div className="w-[20px] md:w-[24px]" aria-hidden="true" />
      </div>
    </div>
  );
}

function H1Wrap() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[30px] items-center mb-[-100px] md:mb-[-170px] relative shrink-0 w-full md:max-w-[65%]" data-name="h1-wrap">
      <FadeInView>
        <h1 className="font-primary leading-[0.9] not-italic relative shrink-0 text-[48px] md:text-[80px] lg:text-[100px] text-black text-center tracking-[-0.02em] uppercase w-full whitespace-pre-wrap">{`BUILT FOR THE FLOW STATE. WITHOUT THE NOISE`}</h1>
      </FadeInView>
      <FadeInView className="flex items-center justify-center relative shrink-0 w-full max-w-[600px]">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-secondary-regular leading-[1.4] not-italic relative text-[16px] md:text-[16px] text-black text-center tracking-normal whitespace-pre-wrap px-4">Field-tested during the search for Sody, now officially released. Engineered for the focus required to locate the impossible. No sugar spikes. No jitters.</p>
        </div>
      </FadeInView>
      <FadeInView>
        <Button />
      </FadeInView>
    </div>
  );
}

function VectorLayer() {
  return (
    <div className="col-1 h-[98px] ml-[298.91px] mt-[194px] relative row-1 w-[163px]" data-name="Vector_layer">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 163 98">
        <g clipPath="url(#clip0_1_649)" id="Vector_layer">
          <g id="Group">
            <path d={svgPaths.p3ad149b0} fill="var(--fill-0, #FEBD1A)" id="Vector" />
            <path d={svgPaths.p3f3b35b0} fill="var(--fill-0, black)" id="Vector_2" />
          </g>
          <path d={svgPaths.p5966600} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.p13744100} fill="var(--fill-0, black)" id="Vector_4" />
          <path d={svgPaths.pb8c9500} fill="var(--fill-0, #FDBD1C)" id="Vector_5" />
          <path d={svgPaths.p76d5230} fill="var(--fill-0, black)" id="Vector_6" />
          <path d={svgPaths.p14782000} fill="var(--fill-0, black)" id="Vector_7" />
          <path d={svgPaths.p2bf0fd00} fill="var(--fill-0, black)" id="Vector_8" />
          <g id="Group_2">
            <path d={svgPaths.p191333c0} fill="var(--fill-0, #FDBD1C)" id="Vector_9" />
            <path d={svgPaths.p3967b380} fill="var(--fill-0, black)" id="Vector_10" />
          </g>
          <path d={svgPaths.p3b990e70} fill="var(--fill-0, #FDBD1C)" id="Vector_11" />
          <path d={svgPaths.p14e12e00} fill="var(--fill-0, black)" id="Vector_12" />
          <path d={svgPaths.ped3cb70} fill="var(--fill-0, black)" id="Vector_13" />
          <path d={svgPaths.p25f06fb1} fill="var(--fill-0, black)" id="Vector_14" />
          <path d={svgPaths.p3f3b35b0} fill="var(--fill-0, black)" id="Vector_15" />
          <path d={svgPaths.p2f72e7f0} fill="var(--fill-0, black)" id="Vector_16" />
          <path d={svgPaths.pa330600} fill="var(--fill-0, black)" id="Vector_17" />
          <path d={svgPaths.p3af0c000} fill="var(--fill-0, black)" id="Vector_18" />
          <path d={svgPaths.p28f78380} fill="var(--fill-0, black)" id="Vector_19" />
        </g>
        <defs>
          <clipPath id="clip0_1_649">
            <rect fill="white" height="98" width="163" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[0_-0.02%_0_0.02%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 301.993 494.958">
        <g id="Group">
          <path d={svgPaths.p3a58300} fill="var(--fill-0, #060707)" id="Vector" />
          <path d={svgPaths.p20178d00} fill="var(--fill-0, #060707)" id="Vector_2" />
          <path d={svgPaths.p34aaa800} fill="var(--fill-0, #060707)" id="Vector_3" />
          <path d={svgPaths.p1ae17900} fill="var(--fill-0, #060707)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function HLnxKi() {
  return (
    <div className="absolute contents inset-[0_-0.02%_0_0.02%]" data-name="hLnxKI">
      <Group />
    </div>
  );
}

function Layer() {
  return (
    <div className="col-1 h-[495px] ml-[474.91px] mt-[341px] overflow-clip relative row-1 w-[302px]" data-name="Layer_1">
      <div className="absolute inset-[1.9%_4.5%_49.93%_5.87%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 270.662 238.438">
          <path d={svgPaths.p217e98c0} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[48.04%_3.1%_23.7%_3.58%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 281.822 139.902">
          <path d={svgPaths.p965d300} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[68.08%_15.5%_1.92%_48.27%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 109.406 148.524">
          <path d={svgPaths.p1f808700} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <HLnxKi />
    </div>
  );
}

function Layer1() {
  return (
    <div className="h-[95.133px] relative w-[109.703px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 109.703 95.1327">
        <g clipPath="url(#clip0_1_549)" id="Layer_1">
          <path d={svgPaths.p196a000} fill="var(--fill-0, #171604)" id="Vector" />
          <path d={svgPaths.p1449300} fill="var(--fill-0, #FAEA2F)" id="Vector_2" />
          <path d={svgPaths.p2b903300} fill="var(--fill-0, #E0BF23)" id="Vector_3" />
          <path d={svgPaths.p26bfc600} fill="var(--fill-0, #E0BF23)" id="Vector_4" />
          <path d={svgPaths.p315022f0} fill="var(--fill-0, #E0BF23)" id="Vector_5" />
          <path d={svgPaths.p3dab6f80} fill="var(--fill-0, #FAEA2F)" id="Vector_6" />
          <path d={svgPaths.p13473280} fill="var(--fill-0, #FAF1A4)" id="Vector_7" />
          <path d={svgPaths.p17fcf900} fill="var(--fill-0, #6ABC45)" id="Vector_8" />
          <path d={svgPaths.p1f5b0c80} fill="var(--fill-0, #FAF1A4)" id="Vector_9" />
          <path d={svgPaths.p3cccb300} fill="var(--fill-0, #6ABC45)" id="Vector_10" />
          <path d={svgPaths.pc0eb800} fill="var(--fill-0, #E0BF23)" id="Vector_11" />
          <path d={svgPaths.p28848100} fill="var(--fill-0, #E0BF23)" id="Vector_12" />
          <path d={svgPaths.p3b42a300} fill="var(--fill-0, #E0BF23)" id="Vector_13" />
          <path d={svgPaths.pde39780} fill="var(--fill-0, #FAF1A4)" id="Vector_14" />
          <path d={svgPaths.p39f87430} fill="var(--fill-0, #171604)" id="Vector_15" />
          <path d={svgPaths.p11e1fe00} fill="var(--fill-0, #FAF1A4)" id="Vector_16" />
          <path d={svgPaths.pa970ec0} fill="var(--fill-0, #171604)" id="Vector_17" />
          <path d={svgPaths.p5a32e40} fill="var(--fill-0, #171604)" id="Vector_18" />
          <path d={svgPaths.p1e8bde00} fill="var(--fill-0, #171604)" id="Vector_19" />
          <path d={svgPaths.p1aa8de00} fill="var(--fill-0, #171604)" id="Vector_20" />
          <path d={svgPaths.p4744c00} fill="var(--fill-0, #171604)" id="Vector_21" />
          <path d={svgPaths.pa645f00} fill="var(--fill-0, #171604)" id="Vector_22" />
          <path d={svgPaths.p265bc080} fill="var(--fill-0, #171604)" id="Vector_23" />
          <path d={svgPaths.p1c3d0800} fill="var(--fill-0, #171604)" id="Vector_24" />
          <path d={svgPaths.p1c0fd500} fill="var(--fill-0, #171604)" id="Vector_25" />
          <path d={svgPaths.p1495bfa0} fill="var(--fill-0, #171604)" id="Vector_26" />
          <path d={svgPaths.p464ed80} fill="var(--fill-0, #FAF1A4)" id="Vector_27" />
          <path d={svgPaths.p1e3d5d40} fill="var(--fill-0, #FAF1A4)" id="Vector_28" />
          <path d={svgPaths.p3c45ec00} fill="var(--fill-0, #E0BF23)" id="Vector_29" />
          <path d={svgPaths.pf48a400} fill="var(--fill-0, #171604)" id="Vector_30" />
          <path d={svgPaths.p1593b500} fill="var(--fill-0, #171604)" id="Vector_31" />
          <path d={svgPaths.p2ae09600} fill="var(--fill-0, #171604)" id="Vector_32" />
          <path d={svgPaths.p1d5fccc0} fill="var(--fill-0, #171604)" id="Vector_33" />
          <path d={svgPaths.p93bb100} fill="var(--fill-0, #171604)" id="Vector_34" />
        </g>
        <defs>
          <clipPath id="clip0_1_549">
            <rect fill="white" height="95.1327" width="109.703" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Layer2() {
  return (
    <div className="h-[128.774px] relative w-[148.496px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 148.496 128.774">
        <g clipPath="url(#clip0_1_674)" id="Layer_1">
          <path d={svgPaths.pc0c7800} fill="var(--fill-0, #171604)" id="Vector" />
          <path d={svgPaths.p36140fc0} fill="var(--fill-0, #FAEA2F)" id="Vector_2" />
          <path d={svgPaths.p6547c80} fill="var(--fill-0, #E0BF23)" id="Vector_3" />
          <path d={svgPaths.p30df7800} fill="var(--fill-0, #E0BF23)" id="Vector_4" />
          <path d={svgPaths.pa2a1000} fill="var(--fill-0, #E0BF23)" id="Vector_5" />
          <path d={svgPaths.p3202ec00} fill="var(--fill-0, #FAEA2F)" id="Vector_6" />
          <path d={svgPaths.p21a8a400} fill="var(--fill-0, #FAF1A4)" id="Vector_7" />
          <path d={svgPaths.p225ba5f0} fill="var(--fill-0, #6ABC45)" id="Vector_8" />
          <path d={svgPaths.p2cb79280} fill="var(--fill-0, #FAF1A4)" id="Vector_9" />
          <path d={svgPaths.p100cfc00} fill="var(--fill-0, #6ABC45)" id="Vector_10" />
          <path d={svgPaths.p2a916100} fill="var(--fill-0, #E0BF23)" id="Vector_11" />
          <path d={svgPaths.p38023700} fill="var(--fill-0, #E0BF23)" id="Vector_12" />
          <path d={svgPaths.p225cb800} fill="var(--fill-0, #E0BF23)" id="Vector_13" />
          <path d={svgPaths.p2d510100} fill="var(--fill-0, #FAF1A4)" id="Vector_14" />
          <path d={svgPaths.p13ffff00} fill="var(--fill-0, #171604)" id="Vector_15" />
          <path d={svgPaths.p3db4c870} fill="var(--fill-0, #FAF1A4)" id="Vector_16" />
          <path d={svgPaths.p3f1a9340} fill="var(--fill-0, #171604)" id="Vector_17" />
          <path d={svgPaths.p3c4efff0} fill="var(--fill-0, #171604)" id="Vector_18" />
          <path d={svgPaths.p389d580} fill="var(--fill-0, #171604)" id="Vector_19" />
          <path d={svgPaths.p161dfb00} fill="var(--fill-0, #171604)" id="Vector_20" />
          <path d={svgPaths.p3556cc80} fill="var(--fill-0, #171604)" id="Vector_21" />
          <path d={svgPaths.p16b7c600} fill="var(--fill-0, #171604)" id="Vector_22" />
          <path d={svgPaths.p19d81a80} fill="var(--fill-0, #171604)" id="Vector_23" />
          <path d={svgPaths.p1567fd80} fill="var(--fill-0, #171604)" id="Vector_24" />
          <path d={svgPaths.p7629100} fill="var(--fill-0, #171604)" id="Vector_25" />
          <path d={svgPaths.p669b2c0} fill="var(--fill-0, #171604)" id="Vector_26" />
          <path d={svgPaths.p2328fb80} fill="var(--fill-0, #FAF1A4)" id="Vector_27" />
          <path d={svgPaths.p229ef580} fill="var(--fill-0, #FAF1A4)" id="Vector_28" />
          <path d={svgPaths.p26c2ab80} fill="var(--fill-0, #E0BF23)" id="Vector_29" />
          <path d={svgPaths.p1db65e00} fill="var(--fill-0, #171604)" id="Vector_30" />
          <path d={svgPaths.p30f40b00} fill="var(--fill-0, #171604)" id="Vector_31" />
          <path d={svgPaths.p2e637d70} fill="var(--fill-0, #171604)" id="Vector_32" />
          <path d={svgPaths.p30bec800} fill="var(--fill-0, #171604)" id="Vector_33" />
          <path d={svgPaths.p31c632f0} fill="var(--fill-0, #171604)" id="Vector_34" />
        </g>
        <defs>
          <clipPath id="clip0_1_674">
            <rect fill="white" height="128.774" width="148.496" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DecorativeElementCat() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] pt-10 md:pt-0 mb-10 md:mb-[-170px] place-items-start relative shrink-0 scale-[0.6] md:scale-100 origin-top max-h-[500px] md:max-h-none" data-name="decorative-element-cat">
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="col-1 row-1 grid grid-cols-[max-content] grid-rows-[max-content] place-items-start"
      >
        <div className="col-1 flex h-[1264.644px] items-center justify-center ml-0 mt-0 relative row-1 w-[1263.23px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="-rotate-165 flex-none">
            <div className="h-[1033px] relative w-[1031px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1031 1033">
                <ellipse cx="515.5" cy="516.5" fill="url(#paint0_radial_1_647)" id="Ellipse 4" rx="515.5" ry="516.5" />
                <defs>
                  <radialGradient cx="0" cy="0" gradientTransform="translate(515.5 516.5) rotate(-88.2213) scale(448.598 447.73)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_647" r="1">
                    <stop stopColor="#F97316" />
                    <stop offset="1" stopColor="#F97316" stopOpacity="0" />
                  </radialGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="col-1 h-[482px] ml-[385.91px] mt-[340px] relative row-1 w-[481px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 481 482">
            <ellipse cx="240.5" cy="241" fill="var(--fill-0, #FFEDD5)" id="Ellipse 3" rx="240.5" ry="241" />
          </svg>
        </div>
        <div className="col-1 h-[482px] ml-[385.91px] mt-[340px] relative row-1 w-[481px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 481 482">
            <ellipse cx="240.5" cy="241" fill="url(#paint0_radial_1_619)" fillOpacity="0.6" id="Ellipse 7" rx="240.5" ry="241" />
            <defs>
              <radialGradient cx="0" cy="0" gradientTransform="translate(240.5 241) rotate(90) scale(241 240.5)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_619" r="1">
                <stop stopColor="#C2410C" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="col-1 row-1 grid grid-cols-[max-content] grid-rows-[max-content] place-items-start"
      >
        <VectorLayer />
      </motion.div>
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="col-1 row-1 grid grid-cols-[max-content] grid-rows-[max-content] place-items-start"
      >
        <Layer />
      </motion.div>
      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="col-1 row-1 grid grid-cols-[max-content] grid-rows-[max-content] place-items-start"
      >
        <div className="col-1 flex h-[121.88px] items-center justify-center ml-[289.12px] mt-[762.12px] relative row-1 w-[131.825px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="flex-none rotate-[-16.14deg]">
            <Layer1 />
          </div>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="col-1 row-1 grid grid-cols-[max-content] grid-rows-[max-content] place-items-start"
      >
        <div className="col-1 flex h-[195.453px] items-center justify-center ml-[782.12px] mt-[198px] relative row-1 w-[190.544px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="flex-none rotate-[55.14deg]">
            <Layer2 />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Section() {
  return (
    <div className="relative shrink-0 w-full" data-name="section-1">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pt-[80px] md:pt-[100px] pb-[160px] md:pb-[100px] px-6 md:px-[60px] relative w-full">
          <H1Wrap />
          <DecorativeElementCat />
        </div>
      </div>
    </div>
  );
}



import iconNaturalCaffeine from "../assets/icons/icon-plant-caffeine.svg";
import iconNoootropics from "../assets/icons/icon-lions-mane.svg";
import iconLTheanine from "../assets/icons/icon-l-theanine.svg";
import iconFortifiedNutrition from "../assets/icons/icon-vitamins.svg";
import iconRealFruits from "../assets/icons/icon-fibre.svg";

function BenefitItem({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="content-stretch flex flex-col h-auto items-center not-italic relative shrink-0 text-center text-black uppercase w-fit gap-2">
      <img src={icon} alt={label} width={60} height={60} className="w-[48px] h-[48px] md:w-[60px] md:h-[60px] object-contain" />
      <div className="flex flex-col items-center gap-0">
        <p className="font-secondary-medium leading-[normal] relative shrink-0 text-[10px] md:text-[clamp(10px,1.1vw,13px)] tracking-[-0.3444px]">{label}</p>
        <p className="font-primary leading-[0.84] relative shrink-0 text-[22px] md:text-[30px]">{value}</p>
      </div>
    </div>
  );
}

function BenefitsTable() {
  return (
    <>
      {/* Desktop: single row */}
      <div className="hidden md:flex bg-transparent gap-[clamp(30px,4.5vw,60px)] items-center px-[clamp(30px,4vw,60px)] py-[clamp(8px,1vw,16px)] relative justify-center" data-name="benefits-table">
        <BenefitItem label="PLANT CAFFEINE" value="100MG" icon={iconNaturalCaffeine} />
        <BenefitItem label="LION'S MANE" value="500MG" icon={iconNoootropics} />
        <BenefitItem label="L-THEANINE" value="100MG" icon={iconLTheanine} />
        <BenefitItem label="C, E, B COMPLEX" value="VITAMINS" icon={iconFortifiedNutrition} />
        <BenefitItem label="SOURCE OF" value="FIBRE" icon={iconRealFruits} />
      </div>
      {/* Mobile: 2 on top, 3 on bottom */}
      <div className="flex md:hidden flex-col items-center gap-6 px-6 py-[10px]" data-name="benefits-table-mobile">
        <div className="flex justify-center gap-8">
          <BenefitItem label="PLANT CAFFEINE" value="100MG" icon={iconNaturalCaffeine} />
          <BenefitItem label="LION'S MANE" value="500MG" icon={iconNoootropics} />
        </div>
        <div className="flex justify-center gap-8">
          <BenefitItem label="L-THEANINE" value="100MG" icon={iconLTheanine} />
          <BenefitItem label="C, E, B COMPLEX" value="VITAMINS" icon={iconFortifiedNutrition} />
          <BenefitItem label="SOURCE OF" value="FIBRE" icon={iconRealFruits} />
        </div>
      </div>
    </>
  );
}

function ContentWrap() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[30px] items-center px-6 md:px-0 pt-0 relative shrink-0 w-full md:max-w-[65%] pb-0" data-name="content-wrap">
      <FadeInView>
        <h2 className="font-primary leading-[0.9] min-w-full not-italic relative shrink-0 text-[48px] md:text-[80px] lg:text-[100px] text-center text-black tracking-[-0.02em] uppercase w-full whitespace-pre-wrap">
          LOVE COFFEE?
        </h2>
      </FadeInView>
      <FadeInView className="flex h-auto items-center justify-center relative shrink-0 w-full max-w-[600px]">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-secondary-regular leading-[1.4] not-italic relative text-[16px] md:text-[16px] text-black text-center tracking-normal w-full whitespace-pre-wrap px-4">We do too. The first cup is a ritual. The third one? More of a cry for help. That’s why we made Sody. A fizzy alternative to your daily fuel that delivers on flavor and goes beyond in function. <span className="font-semibold">Zero added sugar. No artificial sweeteners.</span></p>
        </div>
      </FadeInView>
      <FadeInView className="flex h-auto items-center justify-center relative shrink-0 w-full">
        <div className="rotate-[0.3deg] md:scale-100">
          <BenefitsTable />
        </div>
      </FadeInView>
    </div>
  );
}

function CurveOverlay() {
  return (
    <div className="absolute -top-[12.95vw] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none" data-name="curve-overlay">
      <svg className="relative block w-[202%] h-[13.1vw] left-[-51%]" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,121 L0,120 C250,0 950,0 1200,120 L1200,121 Z" fill="white" />
      </svg>
    </div>
  );
}

function Section1() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '200px 0px' });

  return (
    <div ref={ref} className="bg-white content-stretch flex flex-col gap-0 h-auto items-center pb-[60px] md:pb-[80px] pt-[80px] md:pt-[100px] relative shrink-0 w-full" data-name="section-2">
      {inView ? (
        <ContentWrap />
      ) : (
        <div className="h-[400px] w-full" />
      )}
    </div>
  );
}


// 400vh outer, 100vh sticky → 300vh of locked scroll.
// Transition animations finish by progress 0.25 (~100vh).
// Daily ritual content then stays fully visible for ~200vh before unpinning.
function FlavorTransitionBlock() {
  const [currentFlavor, setCurrentFlavor] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const flavorCount = MOCK_FLAVORS.length;

  const triggerTransition = useCallback((newIndex: number) => {
    if (isChanging) return;
    setIsChanging(true);
    setCurrentFlavor(newIndex);
    setTimeout(() => setIsChanging(false), 800);
  }, [isChanging]);

  const nextFlavor = useCallback(() => {
    triggerTransition((currentFlavor + 1) % flavorCount);
  }, [currentFlavor, flavorCount, triggerTransition]);

  const prevFlavor = useCallback(() => {
    triggerTransition((currentFlavor - 1 + flavorCount) % flavorCount);
  }, [currentFlavor, flavorCount, triggerTransition]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextFlavor();
      if (e.key === "ArrowLeft") prevFlavor();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextFlavor, prevFlavor]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 20%", "end start"],
  });

  const BG_X = -1.84;
  const canX       = useTransform(scrollYProgress, [0.05, 0.25], [BG_X, -9.0]);
  const canRotateZ = useTransform(scrollYProgress, [0.05, 0.25], [0, -Math.PI * 1.5]);
  const bgScale    = useTransform(scrollYProgress, [0.05, 0.30], [1.0, 3.8]);

  // Staggered slide-in from the right — each column enters one by one, no fade.
  // Spring config mirrors Lenis duration:1.2 exponential easing — critically damped, no bounce.
  const slideSpring = { stiffness: 45, damping: 22, mass: 0.5 };

  // Col 3 is symmetric so a plain useTransform suffices.
  const col3XRaw = useTransform(scrollYProgress, [0.07, 0.17], [110, 0]);
  const col3XNum = useSpring(col3XRaw, slideSpring);

  // Heading, Col 1, Col 2 all have asymmetric entry/exit — handled in one event listener.
  const headingXManual = useMotionValue(110);
  const col1XManual    = useMotionValue(110);
  const col2XManual    = useMotionValue(110);
  const lastProgress   = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (latest: number) => {
    const down = latest >= lastProgress.current;
    lastProgress.current = latest;

    // Heading — entry: 0.05→0.15, exit: 0.12→0.02
    if (down) {
      headingXManual.set(110 * (1 - Math.max(0, Math.min(1, (latest - 0.05) / 0.10))));
    } else {
      headingXManual.set(110 * (1 - Math.max(0, Math.min(1, (latest - 0.02) / 0.10))));
    }

    // Col 1 — entry: 0.00→0.10, exit: 0.135→0.035
    if (down) {
      col1XManual.set(110 * (1 - Math.max(0, Math.min(1, latest / 0.10))));
    } else {
      col1XManual.set(110 * (1 - Math.max(0, Math.min(1, (latest - 0.035) / 0.10))));
    }

    // Col 2 — entry: 0.035→0.135, exit: 0.15→0.05
    if (down) {
      col2XManual.set(110 * (1 - Math.max(0, Math.min(1, (latest - 0.035) / 0.10))));
    } else {
      col2XManual.set(110 * (1 - Math.max(0, Math.min(1, (latest - 0.05)  / 0.10))));
    }
  });

  const headingXNum = useSpring(headingXManual, slideSpring);
  const col1XNum    = useSpring(col1XManual,    slideSpring);
  const col2XNum    = useSpring(col2XManual,    slideSpring);
  const headingX = useTransform(headingXNum, v => `${v}vw`);
  const col1X    = useTransform(col1XNum,    v => `${v}vw`);
  const col2X    = useTransform(col2XNum,    v => `${v}vw`);
  const col3X    = useTransform(col3XNum,    v => `${v}vw`);
  // Clip-path computed per-frame from actual viewport dimensions so it stays locked to
  // the Three.js circle regardless of aspect ratio.
  // Camera: fov=32° (half=16°), z=10. Circle: radius=2.55, center=(BG_X, 0, -1), distance=11.
  // Vertical radius: 2.55 / (2*tan(16°)*11) * 100vh = 40.4vh (independent of aspect).
  // Horizontal center: ndc_x = BG_X / 11 / (tan(16°)*aspect), then (ndc_x+1)/2*100%.
  const clipPath = useTransform(bgScale, v => {
    const aspect = window.innerWidth / window.innerHeight;
    const tanHalfH = Math.tan((16 * Math.PI) / 180) * aspect;
    const cx = ((BG_X / 11 / tanHalfH) + 1) / 2 * 100;
    return `circle(${40.4 * v}vh at ${cx}% 50%)`;
  });

  return (
    <div ref={scrollRef} className="relative w-full" style={{ height: "400vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">

        {/* Full-screen Three.js canvas — z-20 so the expanding circle paints over the FlavorDetails below */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <FlavorScene
            flavorIndex={currentFlavor}
            flavors={MOCK_FLAVORS}
            isChanging={isChanging}
            onNext={nextFlavor}
            onPrev={prevFlavor}
            canX={canX}
            canRotateZ={canRotateZ}
            bgScale={bgScale}
            bgOffsetX={BG_X}
            fullscreen={true}
          />
        </div>

        {/* FlavorDetails panel — stays in place, gets covered by expanding circle */}
        <div className="absolute right-0 top-0 h-full z-10 flex items-center w-full md:w-[40%] justify-center md:justify-start px-6 md:px-8 lg:px-12 pointer-events-none">
          <div className="pointer-events-auto">
            <FlavorDetails
              flavor={MOCK_FLAVORS[currentFlavor]}
              onNext={nextFlavor}
              onPrev={prevFlavor}
            />
          </div>
        </div>

        {/* Clip mask — stays fixed at the circle's screen position, never transforms */}
        <motion.div
          className="absolute inset-0 z-30 pointer-events-none overflow-hidden"
          style={{ clipPath }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pointer-events-none">
            <motion.h2
              className="font-primary text-[clamp(28px,4vw,52px)] text-black uppercase leading-none mb-[clamp(32px,5vh,64px)]"
              style={{ x: headingX }}
            >
              Catch Your Flow
            </motion.h2>
            <div className="flex flex-row items-start justify-center gap-[clamp(24px,4vw,64px)] w-full max-w-[900px]">
              {/* Mental Clarity */}
              <motion.div
                className="flex flex-col items-center text-center gap-4 flex-1"
                style={{ x: col1X }}
              >
                <img src={iconNoootropics} alt="" aria-hidden="true" className="w-[clamp(64px,8vw,100px)] h-[clamp(64px,8vw,100px)] object-contain" />
                <h3 className="font-primary text-[clamp(16px,2vw,22px)] text-black uppercase leading-none">Mental Clarity</h3>
                <p className="font-secondary-regular text-black/60 text-[clamp(13px,1.4vw,15px)] leading-[1.6] max-w-[200px]">
                  Lion's mane mushroom sharpens focus and keeps your mind dialled in. Think clearer, stay sharper.
                </p>
              </motion.div>
              {/* Calm Energy */}
              <motion.div
                className="flex flex-col items-center text-center gap-4 flex-1"
                style={{ x: col2X }}
              >
                <img src={iconNaturalCaffeine} alt="" aria-hidden="true" className="w-[clamp(64px,8vw,100px)] h-[clamp(64px,8vw,100px)] object-contain" />
                <h3 className="font-primary text-[clamp(16px,2vw,22px)] text-black uppercase leading-none">Calm Energy</h3>
                <p className="font-secondary-regular text-black/60 text-[clamp(13px,1.4vw,15px)] leading-[1.6] max-w-[200px]">
                  Natural plant caffeine paired with L-theanine for a smooth, steady lift. No spike, no crash.
                </p>
              </motion.div>
              {/* Body Support */}
              <motion.div
                className="flex flex-col items-center text-center gap-4 flex-1"
                style={{ x: col3X }}
              >
                <img src={iconFortifiedNutrition} alt="" aria-hidden="true" className="w-[clamp(64px,8vw,100px)] h-[clamp(64px,8vw,100px)] object-contain" />
                <h3 className="font-primary text-[clamp(16px,2vw,22px)] text-black uppercase leading-none">Body Support</h3>
                <p className="font-secondary-regular text-black/60 text-[clamp(13px,1.4vw,15px)] leading-[1.6] max-w-[200px]">
                  Essential vitamins and fibre to keep your gut and body thriving. Good stuff, inside and out.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

function ImageWrap() {
  return (
    <div className="relative w-full aspect-[104/155]" data-name="image-wrap">
      <svg className="absolute inset-0 size-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 104.324 154.888">
        <g id="image-wrap">
          <path d={svgPaths.p36a51580} fill="var(--fill-0, #D3E16C)" id="Vector" />
          <path d={svgPaths.p228a8f00} fill="var(--fill-0, #D3E16C)" id="Vector_2" />
          <path d={svgPaths.p112196f0} fill="var(--fill-0, #231F20)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function BenefitsImageWrap({ icon }: { icon: string }) {
  return (
    <div className="flex flex-col items-center justify-center relative shrink-0 w-[clamp(100px,12.5vw,160px)] h-[clamp(100px,12.5vw,160px)]" data-name="benefits-image-wrap">
      <img src={icon} alt="" width={40} height={40} aria-hidden="true" className="w-full h-full object-contain" />
    </div>
  );
}

interface BenefitsCardProps {
  icon: string;
  title: string;
  description: string;
  rotation?: number;
}

function BenefitsCard({ icon, title, description, rotation = 0 }: BenefitsCardProps) {
  return (
    <div className="bg-white content-stretch flex flex-row md:flex-col gap-3 md:gap-[clamp(4px,0.5vw,10px)] items-center justify-start md:justify-center md:px-[clamp(8px,1.65vw,25px)] px-4 py-4 md:px-6 md:py-[clamp(20px,4vw,60px)] relative rounded-card md:rounded-[0.6vw] size-full overflow-hidden" data-name="benefits-card-content-wrap">
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-card md:rounded-[0.6vw]" />
      <div className="shrink-0" style={{ transform: `rotate(${rotation}deg)` }}>
        <BenefitsImageWrap icon={icon} />
      </div>
      <div className="flex flex-col md:items-center items-start pr-6 md:pr-0 gap-1 md:gap-2">
        <h3 className="font-primary leading-none min-w-full not-italic relative shrink-0 text-[24px] md:text-[clamp(32px,4vw,40px)] text-black text-left md:text-center uppercase w-full whitespace-pre-wrap">
          {title}
        </h3>
        <p className="font-secondary-regular leading-[normal] not-italic relative shrink-0 text-[14px] md:text-[clamp(14px,1.8vw,16px)] text-black text-left md:text-center tracking-normal w-full max-w-[200px] md:max-w-[15.7vw] whitespace-pre-wrap">
          {description}
        </p>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="relative w-full aspect-[145/129]">
      <svg className="absolute inset-0 size-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 145.312 128.828">
        <g id="Group 23">
          <path d={svgPaths.p3e233600} fill="var(--fill-0, #F26F69)" id="Vector" />
          <path d={svgPaths.p339c10b0} fill="var(--fill-0, #FBD602)" id="Vector_2" />
          <path d={svgPaths.p332fe700} fill="var(--fill-0, #8676B6)" id="Vector_3" />
          <path d={svgPaths.p1ab1ba00} fill="var(--fill-0, #46B650)" id="Vector_4" />
          <path d={svgPaths.p22e04df0} fill="var(--fill-0, #2BA3CE)" id="Vector_5" />
          <path d={svgPaths.p380d4200} fill="var(--fill-0, #231F20)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="flex flex-col items-center justify-center relative w-full">
      <Group2 />
    </div>
  );
}

function Group1() {
  return (
    <div className="h-[137.643px] relative shrink-0 w-[158.689px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 158.689 137.643">
        <g id="Group 22">
          <path d={svgPaths.p1b4ea200} fill="var(--fill-0, #F8EC2B)" id="Vector" />
          <path d={svgPaths.p2adea280} fill="var(--fill-0, #F8EC2B)" id="Vector_2" />
          <path d={svgPaths.p3440d100} fill="var(--fill-0, #F8EC2B)" id="Vector_3" />
          <path d={svgPaths.p14706100} fill="var(--fill-0, #F8EC2B)" id="Vector_4" />
          <path d={svgPaths.p20dfe500} fill="var(--fill-0, #E1C023)" id="Vector_5" />
          <path d={svgPaths.p38d45700} fill="var(--fill-0, #E1C023)" id="Vector_6" />
          <path d={svgPaths.p3bbead80} fill="var(--fill-0, #E1C023)" id="Vector_7" />
          <path d={svgPaths.p1af1b180} fill="var(--fill-0, #E1C023)" id="Vector_8" />
          <path d={svgPaths.p32595400} fill="var(--fill-0, #E1C023)" id="Vector_9" />
          <path d={svgPaths.p33d683b0} fill="var(--fill-0, #E1C023)" id="Vector_10" />
          <path d={svgPaths.p324d4700} fill="var(--fill-0, #20AD4B)" id="Vector_11" />
          <path d={svgPaths.p2cd7c800} fill="var(--fill-0, #20AD4B)" id="Vector_12" />
          <path d={svgPaths.p220b100} fill="var(--fill-0, #70BF46)" id="Vector_13" />
          <path d={svgPaths.p3c191a00} fill="var(--fill-0, #70BF46)" id="Vector_14" />
          <path d={svgPaths.p1872400} fill="var(--fill-0, #70BF46)" id="Vector_15" />
          <path d={svgPaths.p12831980} fill="var(--fill-0, #70BF46)" id="Vector_16" />
          <path d={svgPaths.p33d34f00} fill="var(--fill-0, #70BF46)" id="Vector_17" />
          <path d={svgPaths.pe7a880} fill="var(--fill-0, #70BF46)" id="Vector_18" />
          <path d={svgPaths.p33229b80} fill="var(--fill-0, #F9F4AA)" id="Vector_19" />
          <path d={svgPaths.p2c8eac00} fill="var(--fill-0, #F9F4AA)" id="Vector_20" />
          <path d={svgPaths.p26233f00} fill="var(--fill-0, #F9F4AA)" id="Vector_21" />
          <path d={svgPaths.p9aa1480} fill="var(--fill-0, #F9F4AA)" id="Vector_22" />
          <path d={svgPaths.p3ebb9480} fill="var(--fill-0, #F9F4AA)" id="Vector_23" />
          <path d={svgPaths.p1dbeb500} fill="var(--fill-0, #F9F4AA)" id="Vector_24" />
          <path d={svgPaths.p1cb035c0} fill="var(--fill-0, #010101)" id="Vector_25" />
          <path d={svgPaths.p3cee94c0} fill="var(--fill-0, #010101)" id="Vector_26" />
          <path d={svgPaths.p2512dd30} fill="var(--fill-0, #010101)" id="Vector_27" />
          <path d={svgPaths.p33c8cc80} fill="var(--fill-0, #010101)" id="Vector_28" />
          <path d={svgPaths.p353dff00} fill="var(--fill-0, #010101)" id="Vector_29" />
          <path d={svgPaths.p3713c100} fill="var(--fill-0, #010101)" id="Vector_30" />
          <path d={svgPaths.p3c28f800} fill="var(--fill-0, #010101)" id="Vector_31" />
          <path d={svgPaths.p4e70700} fill="var(--fill-0, #010101)" id="Vector_32" />
          <path d={svgPaths.p297a8500} fill="var(--fill-0, #010101)" id="Vector_33" />
          <path d={svgPaths.p1a260770} fill="var(--fill-0, #010101)" id="Vector_34" />
          <path d={svgPaths.p18d86500} fill="var(--fill-0, #010101)" id="Vector_35" />
          <path d={svgPaths.pf8df780} fill="var(--fill-0, #010101)" id="Vector_36" />
          <path d={svgPaths.p1a15ca00} fill="var(--fill-0, #010101)" id="Vector_37" />
          <path d={svgPaths.p3afb7300} fill="var(--fill-0, #010101)" id="Vector_38" />
          <path d={svgPaths.p2cbd1800} fill="var(--fill-0, #010101)" id="Vector_39" />
          <path d={svgPaths.p18c2f980} fill="var(--fill-0, #010101)" id="Vector_40" />
          <path d={svgPaths.p3c7a9c80} fill="var(--fill-0, #010101)" id="Vector_41" />
          <path d={svgPaths.p1009f270} fill="var(--fill-0, #010101)" id="Vector_42" />
          <path d={svgPaths.p1dda39c0} fill="var(--fill-0, #010101)" id="Vector_43" />
          <path d={svgPaths.p59000} fill="var(--fill-0, #010101)" id="Vector_44" />
          <path d={svgPaths.p3fb4ff00} fill="var(--fill-0, #010101)" id="Vector_45" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="flex flex-col items-center justify-center relative w-full">
      <Group1 />
    </div>
  );
}

function Group3() {
  return (
    <div className="relative w-full aspect-[119/121]">
      <svg className="absolute inset-0 size-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 118.743 120.84">
        <g id="Group 24">
          <path d={svgPaths.p19fe7f00} fill="var(--fill-0, #231F20)" id="Vector" />
          <path d={svgPaths.p267f6480} fill="var(--fill-0, #F0E3AF)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="flex flex-col items-center justify-center relative w-full">
      <Group3 />
    </div>
  );
}

function BenefitsWrap() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const gap = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], ["-2vw", "0vw", "1.5vw", "4vw"]);
  const springGap = useSpring(gap, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Slide factors for desktop scroll animation
  const x1 = useTransform(scrollYProgress, [0, 0.4], ["-100px", "0px"]);
  const x2 = useTransform(scrollYProgress, [0, 0.4], ["-50px", "0px"]);
  const x3 = useTransform(scrollYProgress, [0, 0.4], ["50px", "0px"]);
  const x4 = useTransform(scrollYProgress, [0, 0.4], ["100px", "0px"]);

  // Spring physics for smooth, delayed following of the scroll
  const smoothX1 = useSpring(x1, { stiffness: 50, damping: 20 });
  const smoothX2 = useSpring(x2, { stiffness: 50, damping: 20 });
  const smoothX3 = useSpring(x3, { stiffness: 50, damping: 20 });
  const smoothX4 = useSpring(x4, { stiffness: 50, damping: 20 });

  return (
    <div ref={containerRef} className="relative w-full overflow-visible z-50 flex justify-center mt-[40px] md:mt-[60px] mb-[100px] md:mb-[280px]" data-name="benefits-wrap">
      <div className="grid grid-cols-1 md:flex md:flex-row md:flex-nowrap justify-items-center justify-center items-center gap-6 md:gap-4 lg:gap-8 w-full max-w-[500px] md:max-w-none md:w-fit px-10 md:px-10 lg:px-20">
        <motion.div
          style={{ x: isMobile ? 0 : smoothX1 }}
          initial={isMobile ? { opacity: 0, y: 30 } : undefined}
          whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0, ease: PREMIUM_EASE } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[-4.68deg]">
            <BenefitsCard
              icon={iconNaturalCaffeine}
              title="NATURAL CAFFEINE"
              description="Guayusa caffeine for a clean, sustained lift."
              rotation={-4.68}
            />
          </div>
        </motion.div>
        <motion.div
          style={{ x: isMobile ? 0 : smoothX2 }}
          initial={isMobile ? { opacity: 0, y: 30 } : undefined}
          whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0.1, ease: PREMIUM_EASE } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[6.6deg]">
            <BenefitsCard
              icon={iconFortifiedNutrition}
              title="FORTIFIED NUTRITION"
              description="Vitamins B1, B2, B6, B12, C, E"
              rotation={6.6}
            />
          </div>
        </motion.div>
        <motion.div
          style={{ x: isMobile ? 0 : smoothX3 }}
          initial={isMobile ? { opacity: 0, y: 30 } : undefined}
          whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0.2, ease: PREMIUM_EASE } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[-6.3deg]">
            <BenefitsCard
              icon={iconRealFruits}
              title="REAL FRUITS"
              description="For authentic taste, texture, and a dose of fibre"
              rotation={-6.3}
            />
          </div>
        </motion.div>
        <motion.div
          style={{ x: isMobile ? 0 : smoothX4 }}
          initial={isMobile ? { opacity: 0, y: 30 } : undefined}
          whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0.3, ease: PREMIUM_EASE } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[5.12deg]">
            <BenefitsCard
              icon={iconNoootropics}
              title="NOOTROPICS"
              description="Lion's Mane + L-Theanine for focus, clarity, and calm energy."
              rotation={5.12}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function PriceTag() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[12px] md:px-[18px] py-[6px] md:py-[8px] relative rounded-[5px] shrink-0 w-fit" data-name="price-tag">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] md:text-[16px] text-center text-black tracking-[-0.2px] uppercase whitespace-nowrap">FROM 2.95</p>
    </div>
  );
}

function IndividualCanWrap() {
  return (
    <div className="h-[400px] md:h-[523px] relative rounded-card shrink-0 w-full bg-[#2D2D2D] overflow-hidden" data-name="individual-can-wrap" style={{ background: 'radial-gradient(33% 33% at 50% 50%, #3C3C3C 0%, #262626 100%)' }}>
      {/* Border removed per user request */}
      <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-[#CA80D9] pointer-events-none" />
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[74px] py-[21px] relative size-full">
          <PriceTag />
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0">
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.2px] uppercase">SHOP NOW</p>
    </div>
  );
}

function CanInfoWrap() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full max-w-[335px]" data-name="can-info-wrap">
      <motion.h4
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        className="font-primary leading-[0.93] min-w-full not-italic relative shrink-0 text-[32px] md:text-[38px] text-center text-white tracking-[-0.48px] uppercase w-full whitespace-pre-wrap cursor-pointer"
      >
        passion flow
      </motion.h4>
      <div className="flex items-center justify-center min-w-full relative shrink-0 w-full">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-secondary-regular leading-[normal] not-italic relative text-[16px] md:text-[16px] text-center text-white tracking-normal w-full whitespace-pre-wrap">A delightful blend of mango and other delicious flavors that truly satisfies.</p>
        </div>
      </div>
      <Frame21 />
    </div>
  );
}

function CanFlavourWrap() {
  return (
    <div className="content-stretch flex flex-col gap-[34px] items-center relative shrink-0 w-full max-w-[407px]" data-name="can-flavour-wrap">
      <IndividualCanWrap />
      <CanInfoWrap />
    </div>
  );
}

function FlavoursWrap() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="flavours-wrap">
      <CanFlavourWrap />
    </div>
  );
}

function PriceTag1() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[12px] md:px-[18px] py-[6px] md:py-[8px] relative rounded-[5px] shrink-0 w-fit" data-name="price-tag">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] md:text-[16px] text-center text-black tracking-[-0.2px] uppercase whitespace-nowrap">FROM 2.95</p>
    </div>
  );
}

function IndividualCanWrap1() {
  return (
    <div className="h-[400px] md:h-[523px] relative rounded-card shrink-0 w-full bg-[#2D2D2D] overflow-hidden" data-name="individual-can-wrap" style={{ background: 'radial-gradient(33% 33% at 50% 50%, #3C3C3C 0%, #262626 100%)' }}>
      {/* Border removed per user request */}
      <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-[#E5EF19] pointer-events-none" />
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[74px] py-[21px] relative size-full">
          <PriceTag1 />
        </div>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0">
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.2px] uppercase">SHOP NOW</p>
    </div>
  );
}

function CanInfoWrap1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full max-w-[335px]" data-name="can-info-wrap">
      <motion.h4
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        className="font-primary leading-[0.93] min-w-full not-italic relative shrink-0 text-[32px] md:text-[38px] text-center text-white tracking-[-0.48px] uppercase w-full whitespace-pre-wrap cursor-pointer"
      >
        YUZU BURST
      </motion.h4>
      <div className="flex items-center justify-center min-w-full relative shrink-0 w-full">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-secondary-regular leading-[normal] not-italic relative text-[16px] md:text-[16px] text-center text-white tracking-normal w-full whitespace-pre-wrap">Crisp, citrusy, and just the right amount of tart to keep you moving.</p>
        </div>
      </div>
      <Frame22 />
    </div>
  );
}

function CanFlavourWrap1() {
  return (
    <div className="content-stretch flex flex-col gap-[34px] items-center relative shrink-0 w-full max-w-[407px]" data-name="can-flavour-wrap">
      <IndividualCanWrap1 />
      <CanInfoWrap1 />
    </div>
  );
}

function FlavoursWrap1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="flavours-wrap">
      <CanFlavourWrap1 />
    </div>
  );
}

function PriceTag2() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[12px] md:px-[18px] py-[6px] md:py-[8px] relative rounded-[5px] shrink-0 w-fit" data-name="price-tag">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] md:text-[16px] text-center text-black tracking-[-0.2px] uppercase whitespace-nowrap">FROM 2.95</p>
    </div>
  );
}

function IndividualCanWrap2() {
  return (
    <div className="h-[400px] md:h-[523px] relative rounded-card shrink-0 w-full bg-[#2D2D2D] overflow-hidden" data-name="individual-can-wrap" style={{ background: 'radial-gradient(33% 33% at 50% 50%, #3C3C3C 0%, #262626 100%)' }}>
      {/* Border removed per user request */}
      <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-[#FFBB12] pointer-events-none" />
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[74px] py-[21px] relative size-full">
          <PriceTag2 />
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0">
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.2px] uppercase">SHOP NOW</p>
    </div>
  );
}

function CanInfoWrap2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full max-w-[335px]" data-name="can-info-wrap">
      <motion.h4
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        className="font-primary leading-[0.93] min-w-full not-italic relative shrink-0 text-[32px] md:text-[38px] text-center text-white tracking-[-0.48px] uppercase w-full whitespace-pre-wrap cursor-pointer"
      >
        MANGO DASH
      </motion.h4>
      <div className="flex items-center justify-center min-w-full relative shrink-0 w-full">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-secondary-regular leading-[normal] not-italic relative text-[16px] md:text-[16px] text-center text-white tracking-normal w-full whitespace-pre-wrap">Golden sunshine in a can. Tropical mango for a sustained, happy lift.</p>
        </div>
      </div>
      <Frame23 />
    </div>
  );
}

function CanFlavourWrap2() {
  return (
    <div className="content-stretch flex flex-col gap-[34px] items-center relative shrink-0 w-full max-w-[407px]" data-name="can-flavour-wrap">
      <IndividualCanWrap2 />
      <CanInfoWrap2 />
    </div>
  );
}

function FlavoursWrap2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="flavours-wrap">
      <CanFlavourWrap2 />
    </div>
  );
}

function CanFlavoursWrap() {
  return (
    <div className="bg-black content-stretch flex flex-wrap gap-[50px] items-center justify-center pt-[80px] md:pt-[100px] pb-[100px] px-6 md:px-[60px] relative shrink-0 w-full" data-name="can-flavours-wrap">
      <FlavoursWrap />
      <FlavoursWrap1 />
      <FlavoursWrap2 />
    </div>
  );
}

function Button2() {
  const handleClick = () => {
    window.location.href = 'https://www.instagram.com/findsody';
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white cursor-pointer group content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] mt-6 z-[1] shrink-0"
      data-name="button-2"
    >
      <p className="font-primary leading-none not-italic relative shrink-0 text-[16px] text-center text-black tracking-[-0.2px] uppercase transition-transform duration-150 group-hover:scale-95">WATCH THE STORY</p>
    </div>
  );
}

function ContentWrap1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[30px] items-center px-6 md:px-0 pt-0 md:pt-0 relative shrink-0 w-full md:max-w-[65%]" data-name="content-wrap">
      <FadeInView>
        <h2 className="font-primary leading-[0.9] min-w-full not-italic relative shrink-0 text-[48px] md:text-[80px] lg:text-[100px] text-white text-center tracking-[-0.02em] uppercase w-full whitespace-pre-wrap">SEEN SODY?</h2>
      </FadeInView>
      <FadeInView className="flex h-auto items-center justify-center relative shrink-0 w-full max-w-[600px]">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-secondary-regular leading-[1.4] not-italic relative text-[16px] md:text-[16px] text-white text-center tracking-normal w-full whitespace-pre-wrap px-4">We lost him recently. Turns out he just took a stroll around the concrete jungle.</p>
        </div>
      </FadeInView>
      <FadeInView>
        <Button2 />
      </FadeInView>
    </div>
  );
}

function InstagramVideoWrap({ url, username, link }: { url: string, username: string, link?: string }) {
  const isVideo = url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm');
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const videoRef = useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (inView && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handle potential autoplay block
      });
    } else if (!inView && videoRef.current) {
      videoRef.current.pause();
    }
  }, [inView]);

  return (
    <div ref={ref} className="content-stretch flex flex-col h-full items-start justify-end px-4 md:px-[22px] py-4 md:py-[28px] relative rounded-card w-full bg-black will-change-transform transform-gpu" data-name="instagram-video-wrap">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-card overflow-hidden bg-black">
        {isVideo ? (
          <video
            ref={videoRef}
            src={inView ? url : undefined}
            preload="none"
            loop
            muted
            playsInline
            className="absolute inset-[4px] md:inset-[6px] w-[calc(100%-8px)] md:w-[calc(100%-12px)] h-[calc(100%-8px)] md:h-[calc(100%-12px)] object-cover rounded-[10px]"
          />
        ) : (
          <img
            alt={username}
            className="absolute inset-[4px] md:inset-[6px] w-[calc(100%-8px)] md:w-[calc(100%-12px)] h-[calc(100%-8px)] md:h-[calc(100%-12px)] object-cover rounded-[10px]"
            src={inView ? url : undefined}
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.6)] via-transparent to-transparent inset-[4px] md:inset-[6px] rounded-[10px]" />
      </div>
      <div aria-hidden="true" className="absolute border-[4px] md:border-[6px] border-solid border-black inset-0 pointer-events-none rounded-card z-10" />
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 md:gap-2 relative z-20 mb-1 md:mb-2 ml-1 md:ml-2 no-underline"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-[14px] h-[14px] md:w-[24px] md:h-[24px] shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" />
          <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="white" />
        </svg>
        <span className="font-primary leading-[0.93] not-italic shrink-0 text-[14px] md:text-[24px] text-white tracking-[-0.64px] uppercase">{username}</span>
      </a>
    </div>
  );
}

function ScrollingInstagramVideos() {
  const videoData = useMemo(() => [
    { url: "/instagram/06. CAFE LUNCH_1.webm", user: "ingus_r", link: "https://www.instagram.com/reel/DVTOMBsDSgE/" },
    { url: "/instagram/07. CAT GANG v2_1.webm", user: "kiwie", link: "https://www.instagram.com/reel/DVV69rBjKjr/" },
    { url: "/instagram/08. TUNNEL V4_1.webm", user: "lindasamsonova", link: "https://www.instagram.com/reel/DVQJO7vjIJp/" },
    { url: "/instagram/11. CAT IN MARKET v2_1.webm", user: "divradzis", link: "https://www.instagram.com/reel/DVQduovjRRERVyyhMiBg6Ydb5F7DOQNi0Z9XOc0/" },
    { url: "/instagram/13. CAT REFLECTION_1.webm", user: "justs__music", link: "https://www.instagram.com/reel/DVLg9YdjCoi/" },
  ], []);

  const items = useMemo(() => [
    { video: videoData[0], rotation: "rotate-[-1.93deg]", width: "w-[160px] md:w-[362px]", height: "h-[267px] md:h-[608px]" },
    { video: videoData[1], rotation: "rotate-[4.23deg]", width: "w-[173px] md:w-[385px]", height: "h-[280px] md:h-[620px]", hasCat: true },
    { video: videoData[2], rotation: "rotate-[-4.18deg]", width: "w-[173px] md:w-[385px]", height: "h-[280px] md:h-[620px]" },
    { video: videoData[3], rotation: "rotate-[2.21deg]", width: "w-[167px] md:w-[365px]", height: "h-[273px] md:h-[609px]" },
    { video: videoData[4], rotation: "rotate-[-1.5deg]", width: "w-[160px] md:w-[362px]", height: "h-[267px] md:h-[608px]" },
  ], [videoData]);

  return (
    <div className="overflow-hidden w-full max-w-none relative pt-10 md:pt-32 pb-0 md:pb-10" data-name="scrolling-instagram-videos">
      <motion.div
        className="flex w-max"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <div className="flex items-center">
          {items.map((item, index) => (
            <div
              key={index}
              className={`${item.width} ${item.height} ${item.rotation} shrink-0 mx-0 md:mx-[-5px] transition-transform hover:scale-105 hover:z-30 duration-300 relative transform-gpu will-change-transform`}
            >
              <InstagramVideoWrap url={item.video.url} username={item.video.user} link={item.video.link} />
              {item.hasCat && (
                <div className="absolute flex h-[46px] md:h-[100.309px] items-center justify-center left-[13px] md:left-[29.1px] top-[-40px] md:top-[-78.48px] w-[160px] md:w-[349.273px] z-40 pointer-events-none scale-[0.7] origin-bottom-left" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
                  <div className="flex-none rotate-[1.76deg]">
                    <div className="h-[41px] md:h-[89.686px] relative w-[158px] md:w-[346.678px]" data-name="decorative-cat-element">
                      <img alt="" aria-hidden="true" width={100} height={100} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDecorativeCatElement} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center">
          {items.map((item, index) => (
            <div
              key={`dup-${index}`}
              className={`${item.width} ${item.height} ${item.rotation} shrink-0 mx-0 md:mx-[-5px] transition-transform hover:scale-105 hover:z-30 duration-300 relative transform-gpu will-change-transform`}
            >
              <InstagramVideoWrap url={item.video.url} username={item.video.user} link={item.video.link} />
              {item.hasCat && (
                <div className="absolute flex h-[46px] md:h-[100.309px] items-center justify-center left-[13px] md:left-[29.1px] top-[-40px] md:top-[-78.48px] w-[160px] md:w-[349.273px] z-40 pointer-events-none scale-[0.7] origin-bottom-left" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
                  <div className="flex-none rotate-[1.76deg]">
                    <div className="h-[41px] md:h-[89.686px] relative w-[158px] md:w-[346.678px]" data-name="decorative-cat-element">
                      <img alt="" aria-hidden="true" width={100} height={100} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDecorativeCatElement} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function CurveOverlayBlack() {
  return (
    <div className="absolute -top-[7.5vw] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none" data-name="curve-overlay-black">
      <svg className="relative block w-[202%] h-[8vw] left-[-51%]" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,121 L0,120 C250,0 950,0 1200,120 L1200,121 Z" fill="black" />
      </svg>
    </div>
  );
}

function Section2() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '200px 0px' });

  return (
    <div ref={ref} className="bg-black content-stretch flex flex-col gap-8 md:gap-[10px] items-center pt-[50px] md:pt-[60px] pb-[80px] md:pb-[100px] mt-[40px] md:mt-[60px] relative shrink-0 w-full" data-name="section-3" data-nav-dark>
      {inView ? (
        <>
          <CurveOverlayBlack />
          <ContentWrap1 />
          <ScrollingInstagramVideos />
        </>
      ) : (
        <div className="h-[400px] w-full" />
      )}
    </div>
  );
}

function StarRating() {
  return (
    <div className="h-[16px] relative shrink-0 w-[120px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 16">
        <g id="Frame 203">
          <path d={svgPaths.p3e298780} fill="var(--fill-0, #DAFC45)" id="Star 1" />
          <path d={svgPaths.p2436db00} fill="var(--fill-0, #DAFC45)" id="Star 2" />
          <path d={svgPaths.p1f970a00} fill="var(--fill-0, #DAFC45)" id="Star 3" />
          <path d={svgPaths.p3d673f00} fill="var(--fill-0, #DAFC45)" id="Star 4" />
          <path d={svgPaths.p12463400} fill="var(--fill-0, #DAFC45)" id="Star 5" />
        </g>
      </svg>
    </div>
  );
}

interface ReviewCardProps {
  name: string;
  text: string;
}

function ReviewCard({ name, text }: ReviewCardProps) {
  return (
    <div className="bg-black flex flex-col gap-[15px] md:gap-[20px] items-center justify-center px-6 py-6 md:px-[30px] md:py-[30px] relative rounded-card shrink-0 w-[280px] md:w-[350px] min-h-fit shadow-lg transition-transform hover:scale-105 duration-300 transform-gpu will-change-transform">
      <div aria-hidden="true" className="absolute border border-solid border-black inset-0 pointer-events-none rounded-card" />
      <p className="font-secondary-medium leading-[0.94] not-italic relative text-[14px] md:text-[16px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">{name}</p>
      <p className="font-primary leading-[1.1] not-italic relative text-[24px] md:text-[36px] lg:text-[43px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">{text}</p>
      <StarRating />
    </div>
  );
}

const REVIEWS = [
  { name: "ALEX M.", text: "THE BEST ENERGY DRINK I'VE EVER HAD. CLEAN FOCUS." },
  { name: "SARAH L.", text: "NO JITTERS, JUST PURE PRODUCTIVITY. LOVE THE YUZU!" },
  { name: "JORDAN K.", text: "SODY IS MY NEW DAILY DRIVER. THE FLAVOR IS UNBEATABLE." },
  { name: "CHRIS P.", text: "PERFECT FOR LATE NIGHT CODING SESSIONS. NO CRASH." }
];

function ScrollingReviews() {
  return (
    <div className="content-stretch flex gap-[32px] items-center pb-[120px] pt-[30px] relative" data-name="scrolling-reviews">
      {REVIEWS.map((review, index) => (
        <ReviewCard key={index} name={review.name} text={review.text} />
      ))}
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] md:gap-[24px] items-center justify-center not-italic relative shrink-0 text-black text-center w-full whitespace-pre-wrap">
      <FadeInView>
        <h2 className="font-primary leading-[0.9] relative shrink-0 text-[clamp(48px,12vw,128px)] tracking-[-0.02em] uppercase w-full">THE SEARCH IS OVER. THE DROP IS NEXT.</h2>
      </FadeInView>
      <FadeInView>
        <p className="font-secondary-regular leading-[1.4] relative shrink-0 text-[16px] md:text-[16px] tracking-normal w-full max-w-[469px] px-4 md:px-0">Now that Sody has been located, we’re preparing the full distribution portal. Sign up now for launch notifications and special early-access offers. Stay ahead of the flow.</p>
      </FadeInView>
    </div>
  );
}

function NewsletterSignupContent() {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const url = form.action;

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });
      setStatus('success');
      trackEvent('generate_lead', { method: 'newsletter', location: 'middle' });
    } catch (error) {
      console.error('Error!', error);
      setStatus('error');
    }
  };

  return (
    <div className="content-stretch flex flex-col gap-4 items-center justify-center relative shrink-0 w-full max-w-[1000px]" data-name="newsletter-signup-content">
      <Frame5 />
      <form
        onSubmit={handleSubmit}
        action="https://script.google.com/macros/s/AKfycbwqVpVEtYb8X7-PxVWWKnnJot_XrBkevxwnuqp1rKvzDMPZ7029kvM2wz7XnE2pNoieoQ/exec"
        method="POST"
        className="flex flex-col items-center gap-4 w-full justify-center max-w-[600px]"
      >
        <div className={`relative w-full max-w-[400px] overflow-hidden rounded-full transition-colors duration-500 ease-out ${status === 'success' ? 'bg-black' : 'bg-white'}`}>
          <div
            className="absolute left-0 top-0 bottom-0 bg-black pointer-events-none z-0"
            style={{
              width: status === 'idle' || status === 'error' ? '0%' : status === 'loading' ? '85%' : '100%',
              transition: status === 'loading' ? 'width 3.5s cubic-bezier(0.2, 0.8, 0.4, 1)' : status === 'success' ? 'width 0.4s ease-in-out' : 'none'
            }}
          />
          <input
            type="email"
            name="email"
            required
            pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
            title="Please enter a valid email address with a domain (e.g., .com)"
            disabled={status === 'loading' || status === 'success'}
            placeholder={status === 'loading' ? "Sending..." : "meow@sodysodas.com"}
            className={`relative z-10 w-full h-[56px] border-none bg-transparent rounded-full px-8 py-4 font-secondary-regular text-[16px] md:text-[16px] tracking-normal text-left focus:outline-none focus:ring-2 transition-all duration-500 ${status === 'success' ? 'text-[#e5ef19] placeholder-[#e5ef19]/50 opacity-100' :
              status === 'loading' ? 'text-white placeholder-white opacity-100 mix-blend-difference' :
                'text-black placeholder-black/30 focus:ring-black/10 disabled:opacity-100'
              }`}
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className={`absolute right-[6px] top-1/2 -translate-y-1/2 cursor-pointer group/arrow flex items-center justify-center w-[44px] h-[44px] rounded-full shrink-0 border-none z-10 transition-all duration-500 ${status === 'success' ? 'bg-[#e5ef19] text-black opacity-100' : status === 'loading' ? 'bg-transparent text-white mix-blend-difference opacity-100' : 'bg-black disabled:bg-neutral-600'}`}
          >
            {status === 'loading' ? (
              <span className="text-inherit text-[12px]">...</span>
            ) : status === 'success' ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-150 group-hover/arrow:translate-x-[2px]">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
        <p className="font-secondary-regular text-[12px] text-black/40 text-center max-w-[400px]">
          {/* By submitting this form, you agree to receive future updates about Sody. You can unsubscribe at any time. */}
        </p>
      </form>
    </div>
  );
}

function NewsletterSignupWrap() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="bg-[#e5ef19] content-stretch flex flex-col h-auto items-center md:items-center px-6 md:px-10 pt-[120px] md:pt-[160px] pb-[80px] md:pb-[100px] relative rounded-card shrink-0 w-full max-w-[1266px]"
      data-name="newsletter-signup-wrap"
    >
      {/* <CatCursorFollower 
        spriteSheetUrl={imgCatSpriteSheet} 
        frameWidth={64} 
        frameHeight={64} 
        scale={2}
        containerRef={containerRef}
      /> */}
      <NewsletterSignupContent />
    </div>
  );
}

function ScrollingBar1() {
  return (
    <div className="relative w-full h-[60px] md:h-[81px] z-20 mt-[35px] md:mt-1" data-name="scrolling-bar-2">
      <div className="overflow-hidden flex flex-nowrap h-[60px] md:h-[81px] bg-white rotate-[1.5deg]">
        <ParallaxText baseVelocity={2}>
          <div className="flex items-center">
            <p className="font-primary text-[32px] md:text-[48px] text-black uppercase px-5 -mt-1 md:-mt-2 leading-none">BUILT FOR THE FLOW STATE. WITHOUT THE NOISE</p>
            <div className="flex items-center justify-center">
              <img src={imgImage200} alt="" width={90} height={90} aria-hidden="true" className="w-[60px] md:w-[90px] flex-shrink-0" />
            </div>
          </div>
        </ParallaxText>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute content-stretch flex flex-col font-primary gap-[17px] items-start leading-[0.93] left-[835px] not-italic text-[16px] text-white top-[100px] tracking-[-0.2px] uppercase w-[108px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full">HOME</p>
      <p className="relative shrink-0 w-full">ABOUT</p>
      <p className="relative shrink-0 w-full">SHOP</p>
      <p className="relative shrink-0 w-full">CONTACT</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute content-stretch flex flex-col font-primary gap-[17px] items-start leading-[0.93] left-[1013px] not-italic text-[16px] text-white top-[100px] tracking-[-0.2px] uppercase w-[172px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full">Instagram</p>
      <p className="relative shrink-0 w-full">Facebook</p>
      <p className="relative shrink-0 w-full">Tiktok</p>
      <p className="relative shrink-0 w-full">Linkedin</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute content-stretch flex flex-col font-primary gap-[17px] items-start leading-[0.93] left-[1208px] not-italic text-[16px] text-white top-[100px] tracking-[-0.2px] uppercase w-[172px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full">e-mail</p>
      <p className="relative shrink-0 w-full">phone</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[13.84%_73.89%_71.03%_5.75%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 293.097 73.2383">
        <g id="Group 57">
          <path d={svgPaths.p1fa97000} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p9227280} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3b552b80} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p202cea80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[9px] items-start justify-center left-[79px] top-[239px] w-[244px]">
      <p className="font-secondary-regular leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.3)] tracking-[-0.56px] w-full whitespace-pre-wrap">meow@sodysodas.com</p>
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 244 1">
            <line id="Line 2" stroke="var(--stroke-0, white)" x2="244" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[343px] px-8 py-3 rounded-[100px] top-[230px]">
      <p className="font-primary h-[17px] leading-none not-italic relative shrink-0 text-[15px] text-black text-center tracking-[-0.3px] uppercase w-[84px] whitespace-pre-wrap">JOIN THE CREW</p>
    </div>
  );
}

function FooterWhiteFullWidth() {
  return (
    <footer className="bg-white pt-16 md:pt-24 pb-8 px-6 md:px-10 lg:px-[80px] w-full flex flex-col items-center border-t border-black/5">
      {/* Top Links & Info */}
      <div className="w-full max-w-[1440px] flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-12 md:mb-16">

        {/* Email */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="font-secondary-medium text-black/40 text-[13px] tracking-widest uppercase">Say Hello</p>
          <a href="mailto:meow@sodysodas.com" className="font-primary text-[28px] md:text-[40px] text-black hover:opacity-70 transition-opacity uppercase tracking-[-1px] leading-none">
            meow@sodysodas.com
          </a>
        </div>

        {/* Socials */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <p className="font-secondary-medium text-black/40 text-[13px] tracking-widest uppercase">Follow Us</p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-black hover:bg-[#FFBB12] hover:border-[#FFBB12] transition-colors"><InstagramIcon /></a>
            <a href="#" className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-black hover:bg-[#FFBB12] hover:border-[#FFBB12] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.04-.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Big Logo with peeking cat */}
      <div className="w-full max-w-[1440px] mb-8 md:mb-12 relative">
        {/* SODY text on top */}
        <svg className="w-full h-auto relative z-10" fill="none" viewBox="0 0 1322.75 351" preserveAspectRatio="xMidYMax meet">
          <g id="Group 57">
            <path d={svgPaths.p2b1c5a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p30671800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p7febf80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2468b000} fill="var(--fill-0, black)" />
          </g>
        </svg>
      </div>

      {/* Bottom Bar */}
      <div className="w-full max-w-[1440px] pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-secondary-medium text-black/50 text-[13px] text-center md:text-left">© 2026 Sody. All rights reserved.<br className="md:hidden" /> (what does this even mean?)</p>
        <div className="flex gap-6">
          <Link to="/policy" className="font-secondary-medium text-black/50 hover:text-black hover:underline transition-colors text-[13px]">Privacy Policy</Link>
          <Link to="/terms" className="font-secondary-medium text-black/50 hover:text-black hover:underline transition-colors text-[13px]">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

function PostFooterTeaser() {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const url = form.action;

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });
      setStatus('success');
      trackEvent('generate_lead', { method: 'newsletter', location: 'bottom' });
    } catch (error) {
      console.error('Error!', error);
      setStatus('error');
    }
  };

  return (
    <div className="w-full bg-white py-24 md:py-32 flex flex-col items-center justify-center px-6 relative z-10 border-t border-black/10" data-name="post-footer-teaser">
      <div className="w-full max-w-[800px] flex flex-col items-center gap-6 text-center">
        <h2 className="font-primary text-[32px] md:text-[40px] uppercase tracking-[-0.02em] leading-[0.9] text-black">
          Is this really it?
        </h2>
        <p className="font-secondary-regular leading-[1.4] text-[16px] md:text-[16px] text-black tracking-normal max-w-[460px]">
          No. We're still working on the website.<br />
          But it's just enough to get you curious, right?
        </p>

        <form
          onSubmit={handleSubmit}
          action="https://script.google.com/macros/s/AKfycbwqVpVEtYb8X7-PxVWWKnnJot_XrBkevxwnuqp1rKvzDMPZ7029kvM2wz7XnE2pNoieoQ/exec"
          method="POST"
          className="flex flex-col items-center gap-4 w-full justify-center max-w-[400px] mt-2"
        >
          <div className={`relative w-full overflow-hidden rounded-full transition-colors duration-500 ease-out ${status === 'success' ? 'bg-[#e5ef19]' : 'bg-black'}`}>
            <div
              className="absolute left-0 top-0 bottom-0 bg-[#e5ef19] pointer-events-none z-0"
              style={{
                width: status === 'idle' || status === 'error' ? '0%' : status === 'loading' ? '85%' : '100%',
                transition: status === 'loading' ? 'width 3.5s cubic-bezier(0.2, 0.8, 0.4, 1)' : status === 'success' ? 'width 0.4s ease-in-out' : 'none'
              }}
            />
            <input
              type="email"
              name="email"
              required
              pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
              title="Please enter a valid email address with a domain (e.g., .com)"
              disabled={status === 'loading' || status === 'success'}
              placeholder={status === 'loading' ? "Sending..." : "meow@sodysodas.com"}
              className={`relative z-10 w-full h-[56px] border-none bg-transparent rounded-full px-8 py-4 font-secondary-regular text-[16px] md:text-[16px] tracking-normal text-left focus:outline-none focus:ring-2 transition-all duration-500 ${status === 'success' ? 'text-black placeholder-black/50 opacity-100' :
                status === 'loading' ? 'text-[#e5ef19] placeholder-[#e5ef19] opacity-100 mix-blend-difference' :
                  'text-white placeholder-white/40 focus:ring-black/10 disabled:opacity-100'
                }`}
            />
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className={`absolute right-[6px] top-1/2 -translate-y-1/2 cursor-pointer group/arrow flex items-center justify-center w-[44px] h-[44px] rounded-full shrink-0 border-none z-10 transition-all duration-500 ${status === 'success' ? 'bg-black text-[#e5ef19] opacity-100' : status === 'loading' ? 'bg-transparent text-[#e5ef19] mix-blend-difference opacity-100' : 'bg-white disabled:bg-neutral-600'}`}
            >
              {status === 'loading' ? (
                <span className="text-inherit text-[12px]">...</span>
              ) : status === 'success' ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-150 group-hover/arrow:translate-x-[2px]">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function MainPageWrap() {
  return (
    <div className="relative content-stretch flex flex-col items-center w-full" data-name="main-page-wrap">
      <AboveFoldSection />
      <div className="-mt-[10px] relative z-30 w-full">
        <ScrollingBar />
      </div>
      <Section1 />
      <FlavorTransitionBlock />
      {/* <BenefitsWrap /> */}
      {/* <Section /> */}
      {/* <div className="mt-[-40px] md:mt-[-60px] relative z-20 w-full">
        <ScrollingBar1 />
      </div> */}
      <Section2 />
      {/* <div className="mb-[60px] md:mb-[120px] mt-[-20px] md:mt-0 w-full flex justify-center px-4 md:px-10">
        <NewsletterSignupWrap />
      </div> */}
      <FooterWhiteFullWidth />
      <PostFooterTeaser />
    </div>
  );
}

export default function Desktop() {
  return (
    <NavInvertedProvider>
      <div className="bg-white relative w-full overflow-x-clip min-h-[100svh]" data-name="Desktop - 14">
        <p className="-translate-x-1/2 absolute font-secondary-regular leading-none left-[27px] not-italic text-[16px] text-center text-white top-[-618px] uppercase w-[56px] whitespace-pre-wrap">SHOP</p>
        <div className="absolute h-0 left-[1.5px] top-[-594px] w-[51px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51 1">
              <line id="Line 1" stroke="var(--stroke-0, white)" x2="51" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <MainPageWrap />
      </div>
    </NavInvertedProvider>
  );
}

