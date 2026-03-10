import svgPaths from "./svg-uyofz9rk2p";
import imgImage200 from "figma:asset/a8b5177e6963d95a2a6a08336b3f9335c96f5e08.png";
import imgCanImage from "figma:asset/d25828766dd2eeab40a22974334bb326075fb977.png";
import imgInstagramVideoWrap from "figma:asset/dde3764ec732c28165614c40653a267706ef7cdb.png";
import imgDecorativeCatElement from "figma:asset/724dcae147ed28b987341d3b52d8dd6a7eeecf25.png";
import imgCatSpriteSheet from "../assets/cat-sprite-sheet.png";
import imgSodyStacked from "../assets/SODY_STACKED.svg";
import imgSodyHead from "../assets/SODY_HEAD.svg";
import iconNaturalCaffeine from "../assets/natural-caffeine.svg";
import iconNoootropics from "../assets/nootropics.svg";
import iconFortifiedNutrition from "../assets/fortified-nutrition.svg";
import iconRealFruits from "../assets/real-fruits.svg";
import { motion, useScroll, useTransform, useVelocity, useAnimationFrame, useSpring, useMotionValue } from "motion/react";
import { CatCursorAnimation } from "../app/components/CatCursorAnimation";
import { CatCursorFollower } from "../app/components/CatPixelSprite";
import { FlavorPickerSection } from "../app/components/FlavorPicker";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import React, { useRef, useMemo } from "react";

function FadeInView({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ 
        duration: 0.8, 
        ease: [0.21, 0.47, 0.32, 0.98] // Custom cubic-bezier for premium feel
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const MOCK_FLAVORS = [
  {
    name: "YUZU BURST",
    price: "$2.99",
    description: "Refreshing dose of yuzu - our least sweet flavour - perfect as a refreshing drink.",
    model_url: "/models/sody_can.glb",
    color: "#E4ED20",
    label_url: "/textures/yuzu_base.png",
    metallic_url: "/textures/yuzu_metallic.png",
    roughness_url: "/textures/yuzu_roughness.png"
  },
  {
    name: "MANGO DASH",
    price: "$2.99",
    description: "Tropical mango blast - perfectly balanced sweetness for an energetic lift.",
    model_url: "/models/sody_can.glb", 
    color: "#FFBB12",
    label_url: "/textures/mango_base.png",
    metallic_url: "/textures/mango_metallic.png",
    roughness_url: "/textures/mango_roughness.png"
  },
  {
    name: "PASSION FLOW",
    price: "$2.99",
    description: "Exotic passionfruit - tart and tangy for ultimate clarity and calm focus.",
    model_url: "/models/sody_can.glb",
    color: "#C8A0D0",
    label_url: "/textures/passion_base.png",
    metallic_url: "/textures/passion_metallic.png",
    roughness_url: "/textures/passion_roughness.png"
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

function MainButton() {
  const handleWoltClick = () => {
    window.open('https://wolt.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      onClick={handleWoltClick}
      className="bg-black cursor-pointer hover:bg-neutral-800 transition-colors content-stretch flex items-center justify-center px-6 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0" 
      data-name="main-button"
    >
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[14px] md:text-[20px] text-center text-white tracking-[-0.2px] uppercase">BUY ON WOLT</p>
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
    } catch (error) {
      console.error('Error!', error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 w-full max-w-[600px] px-6 relative z-[200] animate-in fade-in zoom-in duration-500">
        <div className="bg-[#f2f87a] rounded-full px-12 py-6">
          <p className="font-['Decalotype:Bold',sans-serif] text-[24px] text-[#8E9D4B] uppercase tracking-tight">YOU'RE IN THE CREW!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-[600px] px-6 relative z-[200]">
      <div className="flex flex-col text-center">
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[1.4] text-[16px] md:text-[20px] text-black tracking-[-0.8px]">
          The search tool that found Sody is now yours. <br className="hidden md:block" />
          Get it on Wolt now & sign up for priority access to our official portal launch.
        </p>
      </div>
      
      <form 
        onSubmit={handleSubmit}
        action="https://script.google.com/macros/s/AKfycbwqVpVEtYb8X7-PxVWWKnnJot_XrBkevxwnuqp1rKvzDMPZ7029kvM2wz7XnE2pNoieoQ/exec" 
        method="POST"
        className="flex flex-col items-center gap-4 w-full justify-center"
      >
        <div className="relative w-full max-w-[400px]">
          <input 
            type="email" 
            name="email"
            required
            disabled={status === 'loading'}
            placeholder={status === 'loading' ? "Sending..." : "Enter e-mail here"}
            className="w-full h-[56px] bg-white border-none rounded-full px-8 py-4 text-black placeholder-black/30 font-['Neutral_Sans:Regular',sans-serif] text-[16px] md:text-[20px] tracking-[-0.8px] text-left focus:outline-none focus:ring-2 focus:ring-black/10 transition-all disabled:opacity-50"
          />
          <button 
            type="submit"
            disabled={status === 'loading'}
            className="absolute right-[6px] top-1/2 -translate-y-1/2 bg-black cursor-pointer hover:bg-neutral-700 transition-colors flex items-center justify-center w-[44px] h-[44px] rounded-full shrink-0 border-none disabled:bg-neutral-600 z-10"
          >
            {status === 'loading' ? (
              <span className="text-white text-[12px]">...</span>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
        <p className="font-['Neutral_Sans:Regular',sans-serif] text-[12px] text-black/40 text-center max-w-[400px]">
          By submitting this form, you agree to receive future updates about Sody. You can unsubscribe at any time.
        </p>
      </form>
    </div>
  );
}

function NavBar() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="nav-bar">
      <NavBarItemsWrap />
      <MainButton />
    </div>
  );
}

function Group4({ logoWidth, windowWidth, isHovered, setIsHovered }: { logoWidth?: any, windowWidth?: number, isHovered?: boolean, setIsHovered?: (v: boolean) => void }) {
  // Calculate relative progress of shrinking (0 at start, 1 at docked)
  // We use a simplified mapping for the internal cat animation
  const initialLogoWidth = (windowWidth || 1200) * 0.9;

  // Use a fallback to avoid crash if logoWidth is undefined (though it should be provided)
  const motionLogoWidth = logoWidth || initialLogoWidth;

  // Manual transform for scroll-based movement
  const scrollCatX = useTransform(
    motionLogoWidth, 
    [initialLogoWidth, 150], 
    [20, 200]
  );
  
  const catOpacity = useTransform(
    motionLogoWidth, 
    [initialLogoWidth, 300], 
    [1, 0]
  );

  // Using a MotionValue for the hover offset to avoid spring conflicts with the transform style
  const hoverX = useMotionValue(20);
  const springHoverX = useSpring(hoverX, { stiffness: 200, damping: 25, restDelta: 0.001 });

  // Use a derived MotionValue that blends smoothly between scroll and hover states
  const combinedX = useTransform(
    [springHoverX, scrollCatX],
    ([latestSpringX, latestScrollX]: any) => {
      // If we are hovered, we want to gradually transition to the spring value
      // But for a truly "seamless" handoff, we simply use the spring value
      // since we sync its target in the useEffect below.
      return latestSpringX;
    }
  );

  React.useEffect(() => {
    // When NOT hovered, we sync the hoverX target to the scroll-based position
    // so that the spring literally "starts" from where the scroll-cat currently is.
    if (!isHovered) {
      hoverX.set(scrollCatX.get());
    } else {
      hoverX.set(-20); // The "peek out" target
    }
  }, [isHovered, hoverX, scrollCatX]);

  return (
    <div className="h-auto aspect-[1322.75/351] relative shrink-0 w-full max-w-none">
      <svg className="absolute block size-full" fill="none" viewBox="0 0 1322.75 351" preserveAspectRatio="xMidYMax meet">
        <g id="Group 57">
          <path d={svgPaths.p2b1c5a00} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p30671800} fill="var(--fill-0, black)" id="Vector_2" />
          <motion.g 
            clipPath="url(#clip0_1_585)" 
            id="Vector_layer" 
            style={{ 
              x: combinedX, 
              opacity: catOpacity,
              scale: 0.8 
            }}
            animate={{ 
              rotate: isHovered ? -5 : 0,
              y: isHovered ? -2 : 0
            }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          >
            <path d={svgPaths.pfa26cb0} fill="var(--fill-0, white)" id="Vector_3" />
            <path d={svgPaths.p327c9a80} fill="var(--fill-0, white)" id="Vector_4" />
            <path d={svgPaths.p2cc3d700} fill="var(--fill-0, white)" id="Vector_5" />
            <path d={svgPaths.p28193980} fill="var(--fill-0, white)" id="Vector_6" />
            <path d={svgPaths.p218b4c80} fill="var(--fill-0, white)" id="Vector_7" />
            <path d={svgPaths.p38897500} fill="var(--fill-0, white)" id="Vector_8" />
            <path d={svgPaths.p37dab700} fill="var(--fill-0, white)" id="Vector_9" />
            <path d={svgPaths.p2161dc00} fill="var(--fill-0, white)" id="Vector_10" />
            <g id="Group">
              <path d={svgPaths.p28bb5400} fill="var(--fill-0, black)" id="Vector_11" />
              <path d={svgPaths.p29f56df0} fill="var(--fill-0, black)" id="Vector_12" />
              <path d={svgPaths.p245c4e72} fill="var(--fill-0, black)" id="Vector_13" />
              <path d={svgPaths.p3cd53200} fill="var(--fill-0, black)" id="Vector_14" />
              <path d={svgPaths.p2de00f00} fill="var(--fill-0, black)" id="Vector_15" />
              <path d={svgPaths.p364d6920} fill="var(--fill-0, black)" id="Vector_16" />
              <path d={svgPaths.p34328700} fill="var(--fill-0, black)" id="Vector_17" />
              <path d={svgPaths.pba18d80} fill="var(--fill-0, black)" id="Vector_18" />
              <path d={svgPaths.p1ae89d00} fill="var(--fill-0, black)" id="Vector_19" />
              <path d={svgPaths.pdac4a80} fill="var(--fill-0, black)" id="Vector_20" />
              <path d={svgPaths.p3717eb00} fill="var(--fill-0, black)" id="Vector_21" />
              <path d={svgPaths.p9e49e80} fill="var(--fill-0, black)" id="Vector_22" />
              <path d={svgPaths.p3efe3400} fill="var(--fill-0, black)" id="Vector_23" />
              <path d={svgPaths.p3a880c00} fill="var(--fill-0, black)" id="Vector_24" />
              <path d={svgPaths.pc5b6c80} fill="var(--fill-0, black)" id="Vector_25" />
              <path d={svgPaths.p3d391f00} fill="var(--fill-0, black)" id="Vector_26" />
              <path d={svgPaths.p25af3080} fill="var(--fill-0, black)" id="Vector_27" />
              <path d={svgPaths.p2333fb80} fill="var(--fill-0, black)" id="Vector_28" />
            </g>
          </motion.g>
          <path 
            d={svgPaths.p7febf80} 
            fill="var(--fill-0, black)" 
            id="Vector_29" 
            className="pointer-events-auto cursor-help"
            onMouseEnter={() => setIsHovered?.(true)}
            onMouseLeave={() => setIsHovered?.(false)}
          />
          <path d={svgPaths.p2468b000} fill="var(--fill-0, black)" id="Vector_30" />
        </g>
        <defs>
          <clipPath id="clip0_1_585">
            <rect fill="white" height="151" transform="translate(602.488 139.138) rotate(-10.1323)" width="177" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function AboveFoldSection() {
  const { scrollY } = useScroll();
  const dummyMotionValue = useMotionValue(0);
  const [windowSize, setWindowSize] = React.useState({ h: 800, w: 1200 });
  const [isHovered, setIsHovered] = React.useState(false);
  
  React.useEffect(() => {
    const handleResize = () => {
      setWindowSize({ h: window.innerHeight, w: window.innerWidth });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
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
  const logoTranslateY = isMobile ? "-50%" : "0%";

  return (
    <div className="bg-[#e5ef19] relative shrink-0 w-full h-svh md:h-screen flex flex-col items-center justify-center md:justify-start pt-0 md:pt-[15vh]" data-name="above-fold-section">
      {/* Background/Navbar wrapper */}
      <div className="fixed top-0 left-0 w-full p-6 md:p-8 lg:px-[60px] lg:py-[15px] z-[9999]">
        <NavBar />
      </div>

      {/* Newsletter Content in the First Section */}
      <HeroNewsletter />

      {/* The Animated Logo (Fixed from start to end) */}
      <motion.div 
        style={{ 
          position: isMobile ? "absolute" : ("fixed" as any),
          top: isMobile ? "auto" : logoTop,
          bottom: isMobile ? "60px" : "auto",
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
          <Group4 logoWidth={isMobile ? dummyMotionValue : logoWidth} windowWidth={windowSize.w} isHovered={isHovered} setIsHovered={setIsHovered} />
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
      <div className="overflow-hidden flex flex-nowrap h-[60px] md:h-[81px] bg-black shadow-[0_10px_30px_rgba(0,0,0,0.5)] -rotate-[1.5deg]">
        <ParallaxText baseVelocity={-2}>
          <div className="flex items-center">
            <p className="font-['Decalotype:Bold',sans-serif] text-[32px] md:text-[48px] text-white uppercase px-5 -mt-1 md:-mt-2 leading-none">FUNCTIONAL SODA FOR CLARITY & CALM ENERGY</p>
            <div className="flex items-center justify-center">
              <img src={imgImage200} alt="" className="w-[60px] md:w-[90px] flex-shrink-0" />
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
      className="bg-black content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0 z-50 cursor-pointer hover:scale-105 transition-transform" 
      data-name="button-1"
    >
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[14px] md:text-[20px] text-center text-white tracking-[-0.2px] uppercase">explore flavors</p>
    </div>
  );
}

function H1Wrap() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[30px] items-center mb-[-100px] md:mb-[-170px] relative shrink-0 w-full md:max-w-[65%]" data-name="h1-wrap">
      <FadeInView>
        <h1 className="font-['Decalotype:Bold',sans-serif] leading-[0.9] not-italic relative shrink-0 text-[48px] md:text-[80px] lg:text-[100px] text-black text-center tracking-[-0.02em] uppercase w-full whitespace-pre-wrap">{`BUILT FOR THE FLOW STATE. WITHOUT THE NOISE`}</h1>
      </FadeInView>
      <FadeInView className="flex items-center justify-center relative shrink-0 w-full max-w-[600px]">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[1.4] not-italic relative text-[16px] md:text-[20px] text-black text-center tracking-[-0.8px] whitespace-pre-wrap px-4">Field-tested during the search for Sody, now officially released. Engineered for the focus required to locate the impossible. No sugar spikes. No jitters.</p>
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
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] pt-24 md:pt-0 mb-0 md:mb-[-170px] place-items-start relative shrink-0 scale-[0.6] md:scale-100 origin-top max-h-[500px] md:max-h-none" data-name="decorative-element-cat">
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
        <div className="content-stretch flex flex-col items-center py-[80px] md:py-[100px] px-6 md:px-[60px] relative w-full">
          <H1Wrap />
          <DecorativeElementCat />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col h-auto items-center not-italic relative shrink-0 text-center text-white uppercase w-fit gap-1">
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[normal] relative shrink-0 text-[8px] md:text-[clamp(10px,1.1vw,13px)] tracking-[-0.3444px]">FIBRE</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[0.84] relative shrink-0 text-[18px] md:text-[30px]">5.28G</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col h-auto items-center not-italic relative shrink-0 text-center text-white uppercase w-fit gap-1">
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[normal] relative shrink-0 text-[8px] md:text-[clamp(10px,1.1vw,13px)] tracking-[-0.3444px]">LION’S MANE</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[0.84] relative shrink-0 text-[18px] md:text-[30px]">500MG</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col h-auto items-center not-italic relative shrink-0 text-center text-white uppercase w-fit gap-1">
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[normal] relative shrink-0 text-[8px] md:text-[clamp(10px,1.1vw,13px)] tracking-[-0.3444px]">L-THEANINE</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[0.84] relative shrink-0 text-[18px] md:text-[30px]">100MG</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col h-auto items-center not-italic relative shrink-0 text-center text-white uppercase w-fit gap-1">
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[normal] relative shrink-0 text-[8px] md:text-[clamp(10px,1.1vw,13px)] tracking-[-0.3444px]">CAFFEINE</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[0.84] relative shrink-0 text-[18px] md:text-[30px]">100MG</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col h-[29.522px] items-center not-italic relative shrink-0 text-center text-white uppercase w-[52.894px]">
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[normal] relative shrink-0 text-[8px] tracking-[-0.3444px]">FIBRE</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[0.84] relative shrink-0 text-[18px]">5.28G</p>
    </div>
  );
}

function BenefitsTable() {
  return (
    <div className="bg-[#2B2B2B] border-[2px] border-white content-stretch flex gap-3 md:gap-[clamp(30px,4.5vw,60px)] items-center px-4 md:px-[clamp(30px,4vw,60px)] py-[10px] md:py-[clamp(8px,1vw,16px)] relative rounded-[80px] md:rounded-[100px] flex-nowrap justify-center" data-name="benefits-table">
      <Frame />
      <Frame9 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function ContentWrap() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[30px] items-center px-6 md:px-0 pt-10 md:pt-0 relative shrink-0 w-full md:max-w-[65%] pb-0" data-name="content-wrap">
      <FadeInView>
        <h2 className="font-['Decalotype:Bold',sans-serif] leading-[0.9] min-w-full not-italic relative shrink-0 text-[48px] md:text-[80px] lg:text-[100px] text-center text-white tracking-[-0.02em] uppercase w-full whitespace-pre-wrap">
          THE 2PM WALL.
          <br />
          IT’S TALLER THAN IT LOOKS
        </h2>
      </FadeInView>
      <FadeInView className="flex h-auto items-center justify-center relative shrink-0 w-full max-w-[600px]">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[1.4] not-italic relative text-[16px] md:text-[20px] text-white text-center tracking-[-0.8px] w-full whitespace-pre-wrap px-4">{`Most energy drinks want you to 'crush' your day. We’d rather you just finish your work so you can go home. Sody provides a grounded, calm energy—the kind that helps you actually solve a problem instead of just vibrating near it.`}</p>
        </div>
      </FadeInView>
      <FadeInView className="flex h-auto items-center justify-center relative shrink-0 w-full">
        <div className="rotate-[0.3deg] scale-90 md:scale-100">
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
        <path d="M0,121 L0,120 C250,0 950,0 1200,120 L1200,121 Z" fill="black" />
      </svg>
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-black content-stretch flex flex-col gap-0 h-auto items-center pb-0 pt-0 relative shrink-0 w-full" data-name="section-2">
      <CurveOverlay />
      <ContentWrap />
      <div className="mt-0 mb-0 w-full relative z-0">
        <FlavorPickerSection 
          flavors={MOCK_FLAVORS} 
          className="w-full bg-transparent"
        />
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
      <img src={icon} alt="" className="w-full h-full object-contain" />
    </div>
  );
}

function BenefitsCardContentWrap() {
  return (
    <div className="bg-white content-stretch flex flex-row md:flex-col gap-0 md:gap-[clamp(4px,0.5vw,10px)] items-center justify-start md:justify-center md:px-[clamp(8px,1.65vw,25px)] px-4 py-4 md:px-6 md:py-[clamp(20px,4vw,60px)] relative rounded-[15px] md:rounded-[0.6vw] size-full overflow-hidden" data-name="benefits-card-content-wrap">
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[15px] md:rounded-[0.6vw]" />
      <div className="rotate-[-4.68deg] shrink-0">
        <BenefitsImageWrap icon={iconNaturalCaffeine} />
      </div>
      <div className="flex flex-col md:items-center items-start pr-6 md:pr-0 gap-1 md:gap-2">
        <h3 className="font-['Decalotype:Bold',sans-serif] leading-none min-w-full not-italic relative shrink-0 text-[24px] md:text-[clamp(32px,4vw,40px)] text-black text-left md:text-center uppercase w-full whitespace-pre-wrap">
          NATURAL CAFFEINE
        </h3>
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] md:text-[clamp(14px,1.8vw,20px)] text-black text-left md:text-center tracking-[-0.8px] w-full max-w-[200px] md:max-w-[15.7vw] whitespace-pre-wrap">Guayusa caffeine for a clean, sustained lift.</p>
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

function BenefitsCardContentWrap1() {
  return (
    <div className="bg-white content-stretch flex flex-row md:flex-col gap-0 md:gap-[clamp(4px,0.5vw,10px)] items-center justify-start md:justify-center md:px-[clamp(8px,1.65vw,25px)] px-4 py-4 md:px-6 md:py-[clamp(20px,4vw,60px)] relative rounded-[15px] md:rounded-[0.6vw] size-full overflow-hidden" data-name="benefits-card-content-wrap">
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[15px] md:rounded-[0.6vw]" />
      <div className="rotate-[6.6deg] shrink-0">
        <BenefitsImageWrap icon={iconFortifiedNutrition} />
      </div>
      <div className="flex flex-col md:items-center items-start pr-6 md:pr-0 gap-1 md:gap-2">
        <h3 className="font-['Decalotype:Bold',sans-serif] leading-none min-w-full not-italic relative shrink-0 text-[24px] md:text-[clamp(32px,4vw,40px)] text-black text-left md:text-center uppercase">
          FORTIFIED NUTRITION
        </h3>
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] md:text-[clamp(14px,1.8vw,20px)] text-black text-left md:text-center tracking-[-0.8px] w-full max-w-[200px] md:max-w-[15.7vw] whitespace-pre-wrap">Vitamins B1, B2, B6, B12, C, E</p>
      </div>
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

function BenefitsCardContentWrap2() {
  return (
    <div className="bg-white content-stretch flex flex-row md:flex-col gap-0 md:gap-[clamp(4px,0.5vw,10px)] items-center justify-start md:justify-center md:px-[clamp(8px,1.65vw,25px)] px-4 py-4 md:px-6 md:py-[clamp(20px,4vw,60px)] relative rounded-[15px] md:rounded-[0.6vw] size-full overflow-hidden" data-name="benefits-card-content-wrap">
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[15px] md:rounded-[0.6vw]" />
      <div className="rotate-[-6.3deg] shrink-0">
        <BenefitsImageWrap icon={iconRealFruits} />
      </div>
      <div className="flex flex-col md:items-center items-start pr-6 md:pr-0 gap-1 md:gap-2">
        <h3 className="font-['Decalotype:Bold',sans-serif] leading-none min-w-full not-italic relative shrink-0 text-[24px] md:text-[clamp(32px,4vw,40px)] text-black text-left md:text-center uppercase w-full whitespace-pre-wrap">
          REAL FRUITS
        </h3>
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] md:text-[clamp(14px,1.8vw,20px)] text-black text-left md:text-center tracking-[-0.8px] w-full max-w-[200px] md:max-w-[15.7vw] whitespace-pre-wrap">For authentic taste, texture, and a dose of fibre</p>
      </div>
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

function BenefitsCardContentWrap3() {
  return (
    <div className="bg-white content-stretch flex flex-row md:flex-col gap-0 md:gap-[clamp(4px,0.5vw,10px)] items-center justify-start md:justify-center md:px-[clamp(8px,1.65vw,25px)] px-4 py-4 md:px-6 md:py-[clamp(20px,4vw,60px)] relative rounded-[15px] md:rounded-[0.6vw] size-full overflow-hidden" data-name="benefits-card-content-wrap">
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[15px] md:rounded-[0.6vw]" />
      <div className="rotate-[5.12deg] shrink-0">
        <BenefitsImageWrap icon={iconNoootropics} />
      </div>
      <div className="flex flex-col md:items-center items-start pr-6 md:pr-0 gap-1 md:gap-2">
        <h3 className="font-['Decalotype:Bold',sans-serif] leading-none min-w-full not-italic relative shrink-0 text-[24px] md:text-[clamp(32px,4vw,40px)] text-black text-left md:text-center uppercase w-full whitespace-pre-wrap">
          NOOTROPICS
        </h3>
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] md:text-[clamp(14px,1.8vw,20px)] text-black text-left md:text-center tracking-[-0.8px] w-full max-w-[200px] md:max-w-[15.7vw] whitespace-pre-wrap">{`Lion's Mane + L-Theanine for focus, clarity, and calm energy.`}</p>
      </div>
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
    <div ref={containerRef} className="relative w-full overflow-visible z-50 flex justify-center -mt-[120px] md:-mt-[170px] mb-[100px] md:mb-[280px]" data-name="benefits-wrap">
      <div className="grid grid-cols-1 md:flex md:flex-row md:flex-nowrap justify-items-center justify-center items-center gap-6 md:gap-4 lg:gap-8 w-full max-w-[500px] md:max-w-none md:w-fit px-10 md:px-10 lg:px-20">
        <motion.div 
          style={{ x: isMobile ? 0 : smoothX1 }}
          initial={isMobile ? { opacity: 0, y: 30 } : false}
          whileInView={isMobile ? { opacity: 1, y: 0 } : false}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0, ease: [0.21, 0.47, 0.32, 0.98] } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[-4.68deg]">
            <BenefitsCardContentWrap />
          </div>
        </motion.div>
        <motion.div 
          style={{ x: isMobile ? 0 : smoothX2 }}
          initial={isMobile ? { opacity: 0, y: 30 } : false}
          whileInView={isMobile ? { opacity: 1, y: 0 } : false}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[6.6deg]">
            <BenefitsCardContentWrap1 />
          </div>
        </motion.div>
        <motion.div 
          style={{ x: isMobile ? 0 : smoothX3 }}
          initial={isMobile ? { opacity: 0, y: 30 } : false}
          whileInView={isMobile ? { opacity: 1, y: 0 } : false}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[-6.3deg]">
            <BenefitsCardContentWrap2 />
          </div>
        </motion.div>
        <motion.div 
          style={{ x: isMobile ? 0 : smoothX4 }}
          initial={isMobile ? { opacity: 0, y: 30 } : false}
          whileInView={isMobile ? { opacity: 1, y: 0 } : false}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={isMobile ? { duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] } : undefined}
          className="flex md:aspect-[286/350] items-center justify-center relative shrink-0 w-full md:w-[clamp(260px,28vw,320px)]"
        >
          <div className="flex-none size-full md:rotate-[5.12deg]">
            <BenefitsCardContentWrap3 />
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
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[16px] md:text-[20px] text-center text-black tracking-[-0.2px] uppercase whitespace-nowrap">FROM 2.95</p>
    </div>
  );
}

function IndividualCanWrap() {
  return (
    <div className="h-[400px] md:h-[523px] relative rounded-[15px] shrink-0 w-full bg-[#2D2D2D] overflow-hidden" data-name="individual-can-wrap" style={{ background: 'radial-gradient(33% 33% at 50% 50%, #3C3C3C 0%, #262626 100%)' }}>
      {/* Border removed per user request */}
      <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-[#C8A0D0] pointer-events-none" />
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[74px] py-[21px] relative size-full">
          <PriceTag />
          <div className="h-[320px] md:h-[414px] relative shrink-0 w-[200px] md:w-[259px]" data-name="can-image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCanImage} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0">
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[20px] text-black text-center tracking-[-0.2px] uppercase">SHOP NOW</p>
    </div>
  );
}

function CanInfoWrap() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full max-w-[335px]" data-name="can-info-wrap">
      <motion.h4 
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        className="font-['Decalotype:Bold',sans-serif] leading-[0.93] min-w-full not-italic relative shrink-0 text-[32px] md:text-[38px] text-center text-white tracking-[-0.48px] uppercase w-full whitespace-pre-wrap cursor-pointer"
      >
        passion flow
      </motion.h4>
      <div className="flex items-center justify-center min-w-full relative shrink-0 w-full">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative text-[16px] md:text-[20px] text-center text-white tracking-[-0.8px] w-full whitespace-pre-wrap">A delightful blend of mango and other delicious flavors that truly satisfies.</p>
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
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[16px] md:text-[20px] text-center text-black tracking-[-0.2px] uppercase whitespace-nowrap">FROM 2.95</p>
    </div>
  );
}

function IndividualCanWrap1() {
  return (
    <div className="h-[400px] md:h-[523px] relative rounded-[15px] shrink-0 w-full bg-[#2D2D2D] overflow-hidden" data-name="individual-can-wrap" style={{ background: 'radial-gradient(33% 33% at 50% 50%, #3C3C3C 0%, #262626 100%)' }}>
      {/* Border removed per user request */}
      <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-[#E5EF19] pointer-events-none" />
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[74px] py-[21px] relative size-full">
          <PriceTag1 />
          <div className="h-[320px] md:h-[414px] relative shrink-0 w-[200px] md:w-[259px]" data-name="can-image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCanImage} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0">
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[20px] text-black text-center tracking-[-0.2px] uppercase">SHOP NOW</p>
    </div>
  );
}

function CanInfoWrap1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full max-w-[335px]" data-name="can-info-wrap">
      <motion.h4 
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        className="font-['Decalotype:Bold',sans-serif] leading-[0.93] min-w-full not-italic relative shrink-0 text-[32px] md:text-[38px] text-center text-white tracking-[-0.48px] uppercase w-full whitespace-pre-wrap cursor-pointer"
      >
        YUZU BURST
      </motion.h4>
      <div className="flex items-center justify-center min-w-full relative shrink-0 w-full">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative text-[16px] md:text-[20px] text-center text-white tracking-[-0.8px] w-full whitespace-pre-wrap">Crisp, citrusy, and just the right amount of tart to keep you moving.</p>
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
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[16px] md:text-[20px] text-center text-black tracking-[-0.2px] uppercase whitespace-nowrap">FROM 2.95</p>
    </div>
  );
}

function IndividualCanWrap2() {
  return (
    <div className="h-[400px] md:h-[523px] relative rounded-[15px] shrink-0 w-full bg-[#2D2D2D] overflow-hidden" data-name="individual-can-wrap" style={{ background: 'radial-gradient(33% 33% at 50% 50%, #3C3C3C 0%, #262626 100%)' }}>
      {/* Border removed per user request */}
      <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-[#FFBB12] pointer-events-none" />
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[74px] py-[21px] relative size-full">
          <PriceTag2 />
          <div className="h-[320px] md:h-[414px] relative shrink-0 w-[200px] md:w-[259px]" data-name="can-image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCanImage} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0">
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[20px] text-black text-center tracking-[-0.2px] uppercase">SHOP NOW</p>
    </div>
  );
}

function CanInfoWrap2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full max-w-[335px]" data-name="can-info-wrap">
      <motion.h4 
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        className="font-['Decalotype:Bold',sans-serif] leading-[0.93] min-w-full not-italic relative shrink-0 text-[32px] md:text-[38px] text-center text-white tracking-[-0.48px] uppercase w-full whitespace-pre-wrap cursor-pointer"
      >
        MANGO DASH
      </motion.h4>
      <div className="flex items-center justify-center min-w-full relative shrink-0 w-full">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative text-[16px] md:text-[20px] text-center text-white tracking-[-0.8px] w-full whitespace-pre-wrap">Golden sunshine in a can. Tropical mango for a sustained, happy lift.</p>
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
    window.open('https://www.instagram.com/findsody', '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-black cursor-pointer hover:bg-neutral-800 transition-colors content-stretch flex items-center justify-center px-8 md:px-[32px] py-3 md:py-[16px] relative rounded-[100px] shrink-0" 
      data-name="button-1"
    >
      <p className="font-['Decalotype:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[20px] text-center text-white tracking-[-0.2px] uppercase">JOIN THE COMMUNITY</p>
    </div>
  );
}

function ContentWrap1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[30px] items-center px-6 md:px-0 pt-0 md:pt-0 relative shrink-0 w-full md:max-w-[65%]" data-name="content-wrap">
      <FadeInView>
        <h2 className="font-['Decalotype:Bold',sans-serif] leading-[0.9] min-w-full not-italic relative shrink-0 text-[48px] md:text-[80px] lg:text-[100px] text-black text-center tracking-[-0.02em] uppercase w-full whitespace-pre-wrap">TESTED ON HUMANS</h2>
      </FadeInView>
      <FadeInView className="flex h-auto items-center justify-center relative shrink-0 w-full max-w-[600px]">
        <div className="rotate-[0.43deg] w-full">
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[1.4] not-italic relative text-[16px] md:text-[20px] text-black text-center tracking-[-0.8px] w-full whitespace-pre-wrap px-4">Spotted in the wild. Documented across the internet.</p>
        </div>
      </FadeInView>
      <FadeInView>
        <Button2 />
      </FadeInView>
    </div>
  );
}

function InstagramVideoWrap({ url, username }: { url: string, username: string }) {
  const isVideo = url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm');

  return (
    <div className="content-stretch flex flex-col h-full items-start justify-end px-4 md:px-[22px] py-4 md:py-[28px] relative rounded-[15px] w-full bg-white will-change-transform transform-gpu" data-name="instagram-video-wrap">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[15px] overflow-hidden bg-black">
        {isVideo ? (
          <video 
            src={url}
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-[4px] md:inset-[6px] w-[calc(100%-8px)] md:w-[calc(100%-12px)] h-[calc(100%-8px)] md:h-[calc(100%-12px)] object-cover rounded-[10px]"
          />
        ) : (
          <img 
            alt={username} 
            className="absolute inset-[4px] md:inset-[6px] w-[calc(100%-8px)] md:w-[calc(100%-12px)] h-[calc(100%-8px)] md:h-[calc(100%-12px)] object-cover rounded-[10px]"
            src={url}
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.6)] via-transparent to-transparent inset-[4px] md:inset-[6px] rounded-[10px]" />
      </div>
      <div aria-hidden="true" className="absolute border-[4px] md:border-[6px] border-solid border-white inset-0 pointer-events-none rounded-[15px] z-10" />
      <p className="font-['Decalotype:Bold',sans-serif] leading-[0.93] not-italic relative shrink-0 text-[18px] md:text-[32px] text-center text-white tracking-[-0.64px] uppercase z-20 mb-1 md:mb-2 ml-1 md:ml-2">{username}</p>
    </div>
  );
}

function ScrollingInstagramVideos() {
  const videoData = useMemo(() => [
    { url: "/instagram/08. TUNNEL V4.webm", user: "@SODY_OFFICIAL" },
    { url: "/instagram/09. CAT_HIDE_SEEK_V2.webm", user: "@SODY_LIFE" },
    { url: "/instagram/13. CAT REFLECTION.webm", user: "JUSTS__MUSIC" },
    { url: "/instagram/MrBalins_Instagram.jpg", user: "@MRBALINS" },
    { url: "/instagram/08. TUNNEL V4.webm", user: "@SODY_WORLD" },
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
              <InstagramVideoWrap url={item.video.url} username={item.video.user} />
              {item.hasCat && (
                <div className="absolute flex h-[46px] md:h-[100.309px] items-center justify-center left-[13px] md:left-[29.1px] top-[-40px] md:top-[-78.48px] w-[160px] md:w-[349.273px] z-40 pointer-events-none" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
                  <div className="flex-none rotate-[1.76deg]">
                    <div className="h-[41px] md:h-[89.686px] relative w-[158px] md:w-[346.678px]" data-name="decorative-cat-element">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDecorativeCatElement} />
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
              <InstagramVideoWrap url={item.video.url} username={item.video.user} />
              {item.hasCat && (
                <div className="absolute flex h-[46px] md:h-[100.309px] items-center justify-center left-[13px] md:left-[29.1px] top-[-40px] md:top-[-78.48px] w-[160px] md:w-[349.273px] z-40 pointer-events-none" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
                  <div className="flex-none rotate-[1.76deg]">
                    <div className="h-[41px] md:h-[89.686px] relative w-[158px] md:w-[346.678px]" data-name="decorative-cat-element">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDecorativeCatElement} />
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

function Section2() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-8 md:gap-[10px] items-center pt-[80px] md:pt-[100px] pb-[100px] md:pb-[120px] relative shrink-0 w-full" data-name="section-3">
      <ContentWrap1 />
      <ScrollingInstagramVideos />
    </div>
  );
}

function Frame14() {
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

function Frame13() {
  return (
    <div className="bg-black flex flex-col gap-[15px] md:gap-[20px] items-center justify-center px-6 py-6 md:px-[30px] md:py-[30px] relative rounded-[15px] shrink-0 w-[280px] md:w-[350px] min-h-fit shadow-lg transition-transform hover:scale-105 duration-300 transform-gpu will-change-transform">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[15px]" />
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[0.94] not-italic relative text-[14px] md:text-[16px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">JOHN JOHNSON</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[1.1] not-italic relative text-[24px] md:text-[36px] lg:text-[43px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">HELLO SDASDASDASDASASD</p>
      <Frame14 />
    </div>
  );
}

function Frame16() {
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

function Frame15() {
  return (
    <div className="bg-black flex flex-col gap-[15px] md:gap-[20px] items-center justify-center px-6 py-6 md:px-[30px] md:py-[30px] relative rounded-[15px] shrink-0 w-[280px] md:w-[350px] min-h-fit shadow-lg transition-transform hover:scale-105 duration-300 transform-gpu will-change-transform">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[15px]" />
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[0.94] not-italic relative text-[14px] md:text-[16px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">JOHN JOHNSON</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[1.1] not-italic relative text-[24px] md:text-[36px] lg:text-[43px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">I LOVE SODY ITS GREAT I CAN NOW DO SPLITS</p>
      <Frame16 />
    </div>
  );
}

function Frame18() {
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

function Frame17() {
  return (
    <div className="bg-black flex flex-col gap-[15px] md:gap-[20px] items-center justify-center px-6 py-6 md:px-[30px] md:py-[30px] relative rounded-[15px] shrink-0 w-[280px] md:w-[350px] min-h-fit shadow-lg transition-transform hover:scale-105 duration-300 transform-gpu will-change-transform">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[15px]" />
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[0.94] not-italic relative text-[14px] md:text-[16px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">JOHN JOHNSON</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[1.1] not-italic relative text-[24px] md:text-[36px] lg:text-[43px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">I LOVE SODY ITS GREAT I CAN NOW DO FLIPS</p>
      <Frame18 />
    </div>
  );
}

function Frame20() {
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

function Frame19() {
  return (
    <div className="bg-black flex flex-col gap-[15px] md:gap-[20px] items-center justify-center px-6 py-6 md:px-[30px] md:py-[30px] relative rounded-[15px] shrink-0 w-[280px] md:w-[350px] min-h-fit shadow-lg transition-transform hover:scale-105 duration-300 transform-gpu will-change-transform">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[15px]" />
      <p className="font-['Neutral_Sans:Medium',sans-serif] leading-[0.94] not-italic relative text-[14px] md:text-[16px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">JOHN JOHNSON</p>
      <p className="font-['Decalotype:Bold',sans-serif] leading-[1.1] not-italic relative text-[24px] md:text-[36px] lg:text-[43px] text-center text-white uppercase w-full max-w-[289px] whitespace-pre-wrap">I LOVE SODY ITS GREAT I CAN NOW DO SPLITS</p>
      <Frame20 />
    </div>
  );
}

function ScrollingReviews() {
  return (
    <div className="content-stretch flex gap-[32px] items-center pb-[120px] pt-[30px] relative" data-name="scrolling-reviews">
      <Frame13 />
      <Frame15 />
      <Frame17 />
      <Frame19 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] md:gap-[24px] items-center justify-center not-italic relative shrink-0 text-black text-center w-full whitespace-pre-wrap">
      <FadeInView>
        <h2 className="font-['Decalotype:Bold',sans-serif] leading-[0.9] relative shrink-0 text-[clamp(48px,12vw,128px)] tracking-[-0.02em] uppercase w-full">THE SEARCH IS OVER. THE DROP IS NEXT.</h2>
      </FadeInView>
      <FadeInView>
        <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[1.4] relative shrink-0 text-[16px] md:text-[20px] tracking-[-0.8px] w-full max-w-[469px] px-4 md:px-0">Now that Sody has been located, we’re preparing the full distribution portal. Sign up now for launch notifications and special early-access offers. Stay ahead of the flow.</p>
      </FadeInView>
    </div>
  );
}

function Frame6() {
  return null;
}

function Frame4() {
  return null;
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
    } catch (error) {
      console.error('Error!', error);
      setStatus('error');
    }
  };

  return (
    <div className="content-stretch flex flex-col gap-4 items-center justify-center relative shrink-0 w-full max-w-[1000px]" data-name="newsletter-signup-content">
      <Frame5 />
      {status === 'success' ? (
        <div className="bg-[#f2f87a] rounded-full px-12 py-6 animate-in fade-in zoom-in duration-500">
          <p className="font-['Decalotype:Bold',sans-serif] text-[24px] text-[#8E9D4B] uppercase tracking-tight">YOU'RE IN THE CREW!</p>
        </div>
      ) : (
        <form 
          onSubmit={handleSubmit}
          action="https://script.google.com/macros/s/AKfycbwqVpVEtYb8X7-PxVWWKnnJot_XrBkevxwnuqp1rKvzDMPZ7029kvM2wz7XnE2pNoieoQ/exec" 
          method="POST"
          className="flex flex-col items-center gap-4 w-full justify-center max-w-[600px]"
        >
          <div className="relative w-full max-w-[400px]">
            <input 
              type="email" 
              name="email"
              required
              disabled={status === 'loading'}
              placeholder={status === 'loading' ? "Sending..." : "Enter e-mail here"}
              className="w-full h-[56px] bg-white border-none rounded-full px-8 py-4 text-black placeholder-black/30 font-['Neutral_Sans:Regular',sans-serif] text-[16px] md:text-[20px] tracking-[-0.8px] text-left focus:outline-none focus:ring-2 focus:ring-black/10 transition-all disabled:opacity-50"
            />
            <button 
              type="submit"
              disabled={status === 'loading'}
              className="absolute right-[6px] top-1/2 -translate-y-1/2 bg-black cursor-pointer hover:bg-neutral-700 transition-colors flex items-center justify-center w-[44px] h-[44px] rounded-full shrink-0 border-none disabled:bg-neutral-600 z-10"
            >
              {status === 'loading' ? (
                <span className="text-white text-[12px]">...</span>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Neutral_Sans:Regular',sans-serif] text-[12px] text-black/40 text-center max-w-[400px]">
            By submitting this form, you agree to receive future updates about Sody. You can unsubscribe at any time.
          </p>
        </form>
      )}
    </div>
  );
}

function NewsletterSignupWrap() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={containerRef}
      className="bg-[#e5ef19] content-stretch flex flex-col h-auto items-center md:items-center px-6 md:px-10 pt-[120px] md:pt-[160px] pb-[80px] md:pb-[100px] relative rounded-[15px] shrink-0 w-full max-w-[1266px]" 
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
    <div className="relative w-full h-[60px] md:h-[81px] z-20 mt-1" data-name="scrolling-bar-2">
      <div className="overflow-hidden flex flex-nowrap h-[60px] md:h-[81px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.5)] rotate-[1.5deg]">
        <ParallaxText baseVelocity={2}>
          <div className="flex items-center">
            <p className="font-['Decalotype:Bold',sans-serif] text-[32px] md:text-[48px] text-black uppercase px-5 -mt-1 md:-mt-2 leading-none">BUILT FOR THE FLOW STATE. WITHOUT THE NOISE</p>
            <div className="flex items-center justify-center">
              <img src={imgImage200} alt="" className="w-[90px] flex-shrink-0" />
            </div>
          </div>
        </ParallaxText>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Decalotype:Bold',sans-serif] gap-[17px] items-start leading-[0.93] left-[835px] not-italic text-[20px] text-white top-[100px] tracking-[-0.2px] uppercase w-[108px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full">HOME</p>
      <p className="relative shrink-0 w-full">ABOUT</p>
      <p className="relative shrink-0 w-full">SHOP</p>
      <p className="relative shrink-0 w-full">CONTACT</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Decalotype:Bold',sans-serif] gap-[17px] items-start leading-[0.93] left-[1013px] not-italic text-[20px] text-white top-[100px] tracking-[-0.2px] uppercase w-[172px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full">Instagram</p>
      <p className="relative shrink-0 w-full">Facebook</p>
      <p className="relative shrink-0 w-full">Tiktok</p>
      <p className="relative shrink-0 w-full">Linkedin</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Decalotype:Bold',sans-serif] gap-[17px] items-start leading-[0.93] left-[1208px] not-italic text-[20px] text-white top-[100px] tracking-[-0.2px] uppercase w-[172px] whitespace-pre-wrap">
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
      <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.3)] tracking-[-0.56px] w-full whitespace-pre-wrap">Enter e-mail here</p>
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
      <p className="font-['Decalotype:Bold',sans-serif] h-[17px] leading-none not-italic relative shrink-0 text-[15px] text-black text-center tracking-[-0.3px] uppercase w-[84px] whitespace-pre-wrap">JOIN THE CREW</p>
    </div>
  );
}

function FooterDarkDescriptionOneColumn() {
  return (
    <div className="bg-[#131313] py-[80px] md:py-[100px] px-6 md:px-10 lg:px-[80px] relative shrink-0 w-full" data-name="Footer/Dark/Description/One Column">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12 text-center md:text-left">
        <div className="flex flex-col gap-6 items-center md:items-start">
          <div className="w-[180px]">
            <svg className="w-full h-auto" fill="none" viewBox="0 0 293.097 73.2383">
              <g id="Group 57">
                <path d={svgPaths.p1fa97000} fill="var(--fill-0, white)" id="Vector" />
                <path d={svgPaths.p9227280} fill="var(--fill-0, white)" id="Vector_2" />
                <path d={svgPaths.p3b552b80} fill="var(--fill-0, white)" id="Vector_3" />
                <path d={svgPaths.p202cea80} fill="var(--fill-0, white)" id="Vector_4" />
              </g>
            </svg>
          </div>
          <p className="font-['Neutral_Sans:Regular',sans-serif] leading-[normal] not-italic relative text-[14px] text-white tracking-[-0.56px] w-full max-w-[252px]">Sign up for our newsletter & special discounts down below.</p>
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-end w-full">
            <div className="flex flex-col gap-2 w-full max-w-[244px]">
              <p className="font-['Neutral_Sans:Regular',sans-serif] text-[14px] text-[rgba(255,255,255,0.3)]">Enter e-mail here</p>
              <div className="h-[1px] bg-white w-full opacity-30" />
            </div>
            <div className="bg-white px-8 py-3 rounded-[100px] cursor-pointer hover:opacity-80 transition-opacity">
              <p className="font-['Decalotype:Bold',sans-serif] text-[15px] text-black text-center tracking-[-0.3px] uppercase">JOIN</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-12 md:gap-20">
          <div className="flex flex-col gap-4 items-center md:items-end">
            <p className="font-['Neutral_Sans:Medium',sans-serif] text-[#c9c9c9] text-[13px] tracking-[-0.26px] uppercase">Socials</p>
            <div className="flex gap-4 text-white">
              <a href="#" className="hover:text-[#DAFC45] transition-colors"><InstagramIcon /></a>
              <a href="#" className="hover:text-[#DAFC45] transition-colors"><FacebookIcon /></a>
              <a href="#" className="hover:text-[#DAFC45] transition-colors"><LinkedInIcon /></a>
            </div>
          </div>

          <div className="flex flex-col gap-4 items-center md:items-end">
            <p className="font-['Neutral_Sans:Medium',sans-serif] text-[#c9c9c9] text-[13px] tracking-[-0.26px] uppercase">Contact</p>
            <div className="flex gap-4 text-white">
              <a href="mailto:hello@sody.com" className="hover:text-[#DAFC45] transition-colors"><EmailIcon /></a>
              <a href="tel:+123456789" className="hover:text-[#DAFC45] transition-colors"><PhoneIcon /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-[60px] pt-[30px] border-t border-white/10 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-['Neutral_Sans:Medium',sans-serif] text-[#c9c9c9] text-[13px]">2026 Sody</p>
        <div className="flex gap-6">
          <p className="font-['Neutral_Sans:Medium',sans-serif] text-[#c9c9c9] text-[13px] cursor-pointer hover:underline">Privacy Policy</p>
          <p className="font-['Neutral_Sans:Medium',sans-serif] text-[#c9c9c9] text-[13px] cursor-pointer hover:underline">Terms of Service</p>
        </div>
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
      <Section />
      <BenefitsWrap />
      <Section1 />
      <div className="mt-[-40px] md:mt-[-60px] relative z-20 w-full">
        <ScrollingBar1 />
      </div>
      <Section2 />
      <div className="mb-[60px] md:mb-[120px] mt-[-20px] md:mt-0 w-full flex justify-center px-4 md:px-10">
        <NewsletterSignupWrap />
      </div>
      <FooterDarkDescriptionOneColumn />
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-white relative w-full overflow-x-hidden min-h-screen" data-name="Desktop - 14">
      <p className="-translate-x-1/2 absolute font-['Neutral_Sans:Regular',sans-serif] leading-none left-[27px] not-italic text-[20px] text-center text-white top-[-618px] uppercase w-[56px] whitespace-pre-wrap">SHOP</p>
      <div className="absolute h-0 left-[1.5px] top-[-594px] w-[51px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51 1">
            <line id="Line 1" stroke="var(--stroke-0, white)" x2="51" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <MainPageWrap />
    </div>

  );
}
