'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Counter({ from, to, label, prefix = "", suffix = "" }: { from: number, to: number | string, label: string, prefix?: string, suffix?: string }) {
  const [count, setCount] = useState<number | string>(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      if (typeof to === 'string') {
        setCount(to);
        return;
      }
      
      let startTime: number | null = null;
      const duration = 1500;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        const easeOut = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(from + (to - from) * easeOut));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, from, to]);

  return (
    <div ref={ref} className="flex flex-col border-l border-[#27272a] pl-6 py-2">
      <div className="font-display italic text-5xl gradient-text mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="font-mono text-[0.6rem] uppercase tracking-widest text-[#71717a]">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const skills = [
    "iOS & SwiftUI", "React Native", "AI Integration", "Figma & UI/UX", 
    "TypeScript", "Go", "PostgreSQL", "Node.js", "Git & CI/CD"
  ];

  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
        
        {/* Left Column */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="font-mono text-[0.7rem] tracking-widest uppercase" style={{ color: 'var(--accent-light)' }}>
            — About
          </div>
          
          <h2 className="font-display italic text-4xl md:text-5xl leading-tight text-[#fafafa]">
            I make things that capture attention — clean code, striking interfaces, and real ideas.
          </h2>
          
          <div className="flex flex-wrap gap-3 mt-6">
            {skills.map((skill, index) => (
              <motion.span 
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-4 py-2 border border-[#27272a] rounded-full font-mono text-[0.6rem] tracking-wider text-[#d4d4d8] bg-transparent hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-all duration-300 cursor-default"
                data-hoverable="true"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 gap-y-16 gap-x-8 lg:gap-x-12"
        >
          <Counter from={0} to={3} suffix="" label="Apps Shipped to App Store" />
          <Counter from={0} to={2} label="Disciplines (CS + Psych)" />
          <Counter from={0} to="∞" label="Attention to detail" />
          <Counter from={0} to={26} prefix="'" label="Graduation Year" />
        </motion.div>
      </div>
    </section>
  );
}
