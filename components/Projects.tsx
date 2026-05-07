'use client';

import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-cream relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 flex items-baseline gap-4"
        >
          <span className="font-mono text-sm tracking-widest uppercase text-muted">
            Selected
          </span>
          <h2 className="font-display italic text-6xl md:text-7xl text-deep">
            Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8" style={{ perspective: '1200px' }}>
          
          {/* Row 1: Featured (Full Width) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:col-span-2"
          >
            <ProjectCard 
              tag="App Design + Development"
              title="Fragry — Perfume Social Media Platform"
              description="A perfume social media platform where you can explore fragrances by notes, follow other users, and save discoveries to your personal boards. Built with obsessive attention to the sensory aesthetic of perfumery."
              tech={["React Native", "Go", "Kubernetes", "PostgreSQL"]}
              status="Live"
              isFeatured={true}
            />
          </motion.div>
          
          {/* Row 2: Two Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <ProjectCard 
              tag="macOS / iOS App"
              title="Local AI Voice-Cloning Audiobook App"
              description="A privacy-first macOS/iOS app integrating the Gutendex API for 70,000+ public books. It utilizes Apple's MLX framework to run local LLMs (Qwen 3.5) for offline text processing, and features a dual-tier text-to-speech pipeline leveraging Qwen 3 for high-fidelity voice cloning."
              tech={["Swift", "MLX", "Qwen 3.5", "iOS"]}
              status="Completed"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <ProjectCard 
              tag="Course Project - COMP 3005"
              title="PostgreSQL CRUD Application"
              description="A database management application built to interface with a PostgreSQL database. Implements robust functionality for retrieving, inserting, updating, and deleting student records via direct SQL interactions."
              tech={["PostgreSQL", "Database Design"]}
              status="Completed"
              href="https://youtu.be/PONek4bWjcc"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
