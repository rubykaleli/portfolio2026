'use client';

import { motion } from 'framer-motion';

export interface ProjectCardProps {
  tag: string;
  title: string;
  description: string;
  tech: string[];
  status: string;
  href?: string;
  isFeatured?: boolean;
}

export default function ProjectCard({ tag, title, description, tech, status, href = "#", isFeatured = false }: ProjectCardProps) {
  return (
    <motion.div
      className={`relative group bg-[#1A1014] border border-sand p-10 flex flex-col gap-6 cursor-pointer transition-all duration-500 ease-out ${
        isFeatured ? 'md:col-span-2' : ''
      }`}
      whileHover={{ 
        y: -4, 
        boxShadow: '0 20px 60px rgba(122, 26, 62, 0.08)'
      }}
    >
      <div className="flex justify-between items-start">
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-rose">{tag}</span>
        
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-rose"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose"></span>
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">{status}</span>
        </div>
      </div>

      <h3 className="font-display text-3xl text-ink">
        {title}
      </h3>

      <p className="font-mono text-[0.8rem] text-muted leading-relaxed">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 pt-2">
        {tech.map((t) => (
          <span 
            key={t} 
            className="px-4 py-2 border border-sand rounded-full font-mono text-[0.6rem] tracking-wider text-ink bg-transparent transition-colors cursor-default"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <a 
          href={href}
          className="inline-block font-mono text-[0.7rem] uppercase tracking-widest text-rose border-b border-transparent hover:border-rose transition-colors duration-300 pb-1"
        >
          View project →
        </a>
      </div>
    </motion.div>
  );
}
