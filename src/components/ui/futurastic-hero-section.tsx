import { Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";
import {
  useMotionTemplate,
  useMotionValue,
  motion,
  animate,
} from "framer-motion";

const COLORS_TOP = ["#E89D2B", "#D946EF", "#A855F7", "#7000FF"];


export const AuroraHero = () => {
  const color = useMotionValue(COLORS_TOP[0]);

  useEffect(() => {
    const controls = animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => controls.stop();
  }, [color]);

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #FFFFFF 50%, ${color})`;
  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 0px 40px -10px ${color}`;

  return (
    <motion.section
      style={{
        backgroundImage,
      }}
      className="relative grid min-h-screen place-content-center overflow-hidden bg-white px-4 py-24 text-gray-900"
    >
      <div className="relative z-10 flex flex-col items-center">
        <span className="mb-1.5 inline-block rounded-full bg-accent/10 border border-accent/20 px-6 py-2 text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-2xl shadow-sm text-accent">
          India's Fastest Growing Fintech Platform
        </span>
        <h1 className="max-w-5xl font-display text-center text-5xl font-black leading-[0.9] tracking-[-0.04em] text-gray-900 sm:text-7xl md:text-[8vw] lg:text-[min(8vw,140px)] uppercase">
          The complete <br />
          BC platform. <br />
          <span className="text-[#E89D2B] text-glow">Without the complete burden.</span>
        </h1>
        <p className="my-8 max-w-2xl text-center text-lg font-medium leading-relaxed text-gray-600 md:text-xl">
          We own the technology and platform compliance. You own the bank relationship and the business. Live in weeks, scale without limits.
        </p>
        <motion.button
          style={{
            border,
            boxShadow,
            ["--clr" as any]: color,
          }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="signup-button group scale-125 mx-auto"
        >
          Become an Agent
          <div className="button__icon-wrapper">
            <FiArrowRight className="h-4 w-4" />
          </div>
        </motion.button>

      </div>

      <div 
        className="absolute inset-0 z-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: `linear-gradient(to right, #888 1px, transparent 1px), linear-gradient(to bottom, #888 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} 
      />
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Stars radius={50} count={2500} factor={4} fade speed={2} />
        </Canvas>
      </div>
    </motion.section>
  );
};
