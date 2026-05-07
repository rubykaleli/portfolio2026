'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const PerfumeBottle3D = dynamic(() => import('./PerfumeBottle3D'), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 px-6 md:px-12 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0E0A0C 0%, #1A0C12 50%, #0E0A0C 100%)' }}>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 w-full h-full items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", staggerChildren: 0.1 }}
          className="flex flex-col gap-6"
        >
          {/* Tag line */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-4 font-mono text-[0.7rem] tracking-widest uppercase text-rose"
          >
            <span className="w-8 h-[1px] bg-rose/60"></span>
            Bachelor of Computer Science, Minor in Psychology
          </motion.div>

          {/* Giant Name */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display italic text-7xl md:text-9xl leading-[0.9] flex flex-col tracking-tight"
          >
            <span className="text-deep">Ruveyda</span>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px var(--deep)" }}>Kaleli</span>
          </motion.h1>

          {/* Bio */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-mono text-sm text-ink/80 max-w-md text-balance leading-relaxed mt-4"
          >
            I build visually satisfying web & app experiences — merging design sensibility 
            with solid engineering to create high-impact, functional products.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <a 
              href="#work" 
              className="px-8 py-4 bg-deep text-cream font-mono text-xs tracking-widest uppercase hover:bg-ink hover:text-cream transition-colors duration-300 flex items-center justify-center"
              data-hoverable="true"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-deep text-deep font-mono text-xs tracking-widest uppercase hover:bg-deep hover:text-cream transition-colors duration-300 flex items-center justify-center"
              data-hoverable="true"
            >
              Say Hello
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content — Perfume Bottle */}
        <div className="hidden lg:flex h-[600px] w-full relative items-center justify-center">
          <PerfumeBottle3D />
        </div>
        
        {/* Mobile fallback */}
        <div className="flex lg:hidden w-full h-64 items-center justify-center opacity-40">
          <svg viewBox="0 0 100 100" className="w-40 h-40 animate-spin-slow">
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--gold)" strokeWidth="1" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="var(--deep)" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-6 md:left-12 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-16 bg-muted/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-full bg-rose absolute top-0 left-0 origin-top"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
      </motion.div>
    </section>
  );
}
