import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles } from 'lucide-react';
import Logo from './Logo';

interface ParallaxHeaderProps {
  title?: string;
  subtitle?: string;
  logo?: boolean;
}

export default function ParallaxHeader({ 
  title = "Digital Liquidity", 
  subtitle = "The future of finance is fluid. Experience the seamless movement of capital in a zero-friction ecosystem.",
  logo = false
}: ParallaxHeaderProps) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.9]);

  return (
    <div className="relative h-[80vh] w-full overflow-hidden bg-white flex items-center justify-center pt-20">
      {/* Parallax Layers */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D946EF]/10 rounded-full blur-[100px]" />
      </motion.div>

      <motion.div 
        style={{ y: y2 }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute top-1/3 right-1/3 w-64 h-64 border border-gray-100 rounded-full" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 border border-gray-100 rounded-full" />
      </motion.div>

      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        {logo && (
          <div className="mb-8 flex justify-center">
            <Logo className="h-24" />
          </div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-4 py-1.5"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-800">Engine Dynamics</span>
        </motion.div>

        <h1 className="font-display text-6xl md:text-8xl font-black tracking-tighter text-gray-900 mb-8">
          {title.split(' ').map((word, i) => (
            <span key={i} className={i % 2 === 1 ? "gradient-text" : ""}>{word} </span>
          ))}
        </h1>

        <p className="mx-auto max-w-2xl text-xl text-gray-600 leading-relaxed">
          {subtitle}
        </p>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-800">Scroll</span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-gray-200 to-transparent" />
      </motion.div>
    </div>
  );
}
