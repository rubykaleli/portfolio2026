"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? "py-4 bg-[#09090b]/80 backdrop-blur-xl border-b border-[#27272a]/50" : "py-8 bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="w-full px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-display text-2xl tracking-tighter italic gradient-text">
          ZRK
        </a>
        
        {/* Right side container */}
        <div className="flex items-center space-x-12">
          {/* Links */}
          <ul className="hidden md:flex items-center space-x-8 font-mono text-[0.65rem] tracking-widest uppercase text-[#a1a1aa]">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="relative group py-2 hover:text-[#fafafa] transition-colors duration-300" data-hoverable="true">
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-300 ease-out group-hover:w-full" style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-warm))' }} />
                </a>
              </li>
            ))}
          </ul>

          {/* Status Badge */}
          <div className="flex items-center space-x-2 font-mono text-[0.65rem] tracking-widest uppercase text-[#71717a]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: 'var(--accent)' }}></span>
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'var(--accent-light)' }}></span>
            </span>
            <span>Available for work</span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
