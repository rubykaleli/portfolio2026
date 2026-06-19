'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const PerfumeBottle3D = dynamic(() => import('./PerfumeBottle3D'), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 px-6 md:px-12 overflow-hidden bg-[#09090b]">

      {/* Animated aurora blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="aurora-blob absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full opacity-[0.07]" 
             style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }} />
        <div className="aurora-blob absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.05]" 
             style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)', animationDelay: '-3s' }} />
        <div className="aurora-blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.03]" 
             style={{ background: 'radial-gradient(circle, #f43f5e 0%, transparent 70%)', animationDelay: '-5s' }} />
      </div>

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
            className="flex items-center gap-4 font-mono text-[0.7rem] tracking-widest uppercase"
            style={{ color: 'var(--accent-light)' }}
          >
            <span className="w-8 h-[1px]" style={{ background: 'var(--accent)' }}></span>
            Computer Science &amp; Psychology @ Carleton University
          </motion.div>

          {/* Giant Name */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display italic text-7xl md:text-9xl leading-[0.9] flex flex-col tracking-tight"
          >
            <span className="gradient-text">Ruveyda</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--accent)' }}>Kaleli</span>
          </motion.h1>

          {/* Bio */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-mono text-sm text-[#a1a1aa] max-w-md text-balance leading-relaxed mt-4"
          >
            I craft premium mobile apps and creative digital experiences. By combining 
            clean engineering with thoughtful design, I build products that are as 
            functional as they are visually striking.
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
              className="group relative px-8 py-4 font-mono text-xs tracking-widest uppercase text-white overflow-hidden rounded-lg flex items-center justify-center transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-warm) 100%)' }}
              data-hoverable="true"
            >
              <span className="relative z-10">View My Work</span>
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-[#27272a] text-[#fafafa] font-mono text-xs tracking-widest uppercase hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-all duration-300 flex items-center justify-center rounded-lg"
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
        <div className="flex lg:hidden w-full h-64 items-center justify-center opacity-30">
          <svg viewBox="0 0 100 100" className="w-40 h-40 animate-spin-slow">
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent)" strokeWidth="1" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="var(--accent-warm)" strokeWidth="1" strokeDasharray="4 4" />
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
        <div className="w-[1px] h-16 bg-[#27272a] relative overflow-hidden">
          <motion.div 
            className="w-full h-full absolute top-0 left-0 origin-top"
            style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-warm))' }}
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-[#52525b]" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
      </motion.div>
    </section>
  );
}
