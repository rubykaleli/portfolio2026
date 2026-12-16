'use client';

import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-[#09090b] relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 flex items-baseline gap-4"
        >
          <span className="font-mono text-sm tracking-widest uppercase text-[#71717a]">
            Selected
          </span>
          <h2 className="font-display italic text-6xl md:text-7xl gradient-text">
            Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8" style={{ perspective: '1200px' }}>
          
          {/* Row 1: Featured App (Full Width) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:col-span-2"
          >
            <ProjectCard 
              tag="App Design + Full-Stack Development"
              title="Fragry — Perfume Social Media Platform"
              description="A perfume social media platform where you can explore fragrances by notes, follow other users, and save discoveries to your personal boards. Built with obsessive attention to the sensory aesthetic of perfumery."
              tech={["React Native", "Go", "Kubernetes", "PostgreSQL"]}
              status="Shipped"
              isFeatured={true}
              href="https://fragry.com"
              linkLabel="Website"
            />
          </motion.div>
          
          {/* Row 2: Secondary Apps (Side-by-Side) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <ProjectCard 
              tag="iOS App + AI Integration"
              title="CASPer Prep AI — SJT Prep Platform"
              description="Ace the CASPer situational judgment test (SJT) with an AI-powered practice environment. Train with full-length mock exams and get instant, real-time feedback on your typed and video responses measuring empathy, equity, and communication."
              tech={["SwiftUI", "iOS", "AI Feedback", "OpenAI API"]}
              status="Live"
              href="https://apps.apple.com/ca/app/casper-prep-ai/id6777382678"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <ProjectCard 
              tag="iOS App + Local Multiplayer"
              title="Tabu Game — Word Party Game"
              description="A fast-paced party word game that turns hangouts into friendly competitions. Built for offline group play with thousands of word cards, custom settings, haptic feedback, and multi-language support."
              tech={["SwiftUI", "iOS", "Haptics", "Local Multiplayer", "UX Design"]}
              status="Live"
              href="https://apps.apple.com/ca/app/tabu-game/id6775616281"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
