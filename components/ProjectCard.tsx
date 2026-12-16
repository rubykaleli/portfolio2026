'use client';

import { motion } from 'framer-motion';

export interface ProjectCardProps {
  tag: string;
  title: string;
  description: string;
  tech: string[];
  status: string;
  href?: string;
  linkLabel?: string;
  isFeatured?: boolean;
}

export default function ProjectCard({ tag, title, description, tech, status, href = "#", linkLabel = "App Store", isFeatured = false }: ProjectCardProps) {
  return (
    <motion.div
      className={`relative group overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 ease-out ${
        isFeatured ? 'md:col-span-2' : ''
      }`}
      whileHover={{ 
        y: -6, 
      }}
    >
      {/* Gradient border glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"
           style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-warm), var(--accent-hot))', margin: '-1px' }} />

      {/* Card content */}
      <div className="relative bg-[#18181b] border border-[#27272a] group-hover:border-transparent rounded-2xl p-8 md:p-10 flex flex-col gap-6 h-full transition-colors duration-500">
        
        {/* Subtle gradient shine on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse at top left, rgba(139, 92, 246, 0.06), transparent 50%)' }} />

        {/* Top Header Row */}
        <div className="relative flex justify-between items-start gap-4">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-widest" style={{ color: 'var(--accent-light)' }}>{tag}</span>
            <h3 className="font-display text-2xl md:text-3xl text-[#fafafa] group-hover:text-white transition-colors duration-300">
              {title}
            </h3>
          </div>
          
          {/* Status indicator */}
          <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#27272a] bg-[#09090b]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#22c55e' }}></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: '#4ade80' }}></span>
            </span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider text-[#71717a]">{status}</span>
          </div>
        </div>

        <p className="relative font-mono text-[0.75rem] text-[#a1a1aa] leading-relaxed">
          {description}
        </p>

        {/* Tech stack badges */}
        <div className="relative flex flex-wrap gap-2 pt-2">
          {tech.map((t) => (
            <span 
              key={t} 
              className="px-3.5 py-1.5 border border-[#27272a] group-hover:border-[#3f3f46] rounded-full font-mono text-[0.6rem] tracking-wider text-[#d4d4d8] bg-[#09090b]/50 transition-colors cursor-default"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <div className="relative mt-auto pt-6 border-t border-[#27272a]">
          <a 
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full font-mono text-[0.65rem] uppercase tracking-widest text-white transition-all duration-300 group/btn"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-warm))' }}
          >
            {/* Apple Logo SVG */}
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5M15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
            </svg>
            {linkLabel}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
