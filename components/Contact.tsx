'use client';

import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import dynamic from 'next/dynamic';
import { useState, FormEvent } from 'react';

const RetroComputer3D = dynamic(() => import('./ArcadeModel3D'), { ssr: false });

// ─── Social Icons ─────────────────────────────────────────────────────────────

const GithubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
);
const LinkedinIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

// ─── Terminal Form ─────────────────────────────────────────────────────────────

const SUCCESS_LINES = [
  '> MESSAGE RECEIVED.',
  '> WILL RESPOND WITHIN 24H.',
  '> CONNECTION TERMINATED. ▓▓▓▓▓▓▓▓▓▓ 100%',
];

function TerminalForm({ onTransmit }: { onTransmit: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [visibleLines, setVisibleLines] = useState<number>(0);

  const playClickSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } catch {
      // AudioContext might be blocked or unsupported
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Custom email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError(true);
      return;
    }

    setIsSending(true);
    setError(false);
    setEmailError(false);

    emailjs.send(
      'service_lhb7oyv',
      'template_mihm78b',
      {
        from_name: name,
        reply_to: email,
        subject: subject,
        message: message,
        time: new Date().toLocaleString(),
      },
      'tZucgXAZA1LRpzeOT'
    )
    .then(() => {
      setIsSending(false);
      onTransmit();
      setSubmitted(true);
      SUCCESS_LINES.forEach((_, i) => {
        setTimeout(() => setVisibleLines(i + 1), 400 * (i + 1));
      });
    })
    .catch(() => {
      setIsSending(false);
      setError(true);
    });
  };

  return (
    <div
      className="w-full rounded-sm font-mono text-sm"
      style={{ background: '#0D0A0B', border: '1px solid #1a3a2a' }}
    >
      {/* Terminal header bar */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: '#1a3a2a', background: '#0a0a0a' }}
      >
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-[0.6rem] tracking-widest uppercase" style={{ color: '#4ADE80', opacity: 0.7 }}>
          TERMINAL_v1.0 — incoming transmission
        </span>
      </div>

      <div className="p-5 md:p-7 space-y-5">
        {/* Blinking cursor line */}
        <div className="flex items-center gap-2" style={{ color: '#4ADE80' }}>
          <span className="opacity-60">&gt;</span>
          <span>establishing connection...</span>
          <span className="cursor-blink inline-block w-[0.55em] h-[1em] align-middle" style={{ background: '#4ADE80' }} />
        </div>

        {!submitted ? (
          <motion.form
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* TO field — static */}
            <div className="flex gap-3 items-center" style={{ color: '#4ADE80' }}>
              <span className="opacity-50 shrink-0">&gt; TO:</span>
              <span className="opacity-80">kaleliruveyda@gmail.com</span>
            </div>

            {/* NAME field */}
            <div className="flex gap-3 items-start" style={{ color: '#4ADE80' }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; NAME:</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={playClickSound}
                placeholder="Your name"
                required
                className="flex-1 bg-transparent outline-none placeholder-[#4ADE80]/30 caret-[#4ADE80]"
                style={{ color: '#4ADE80', fontFamily: 'inherit' }}
              />
            </div>

            {/* EMAIL field */}
            <div className="flex gap-3 items-start" style={{ color: '#4ADE80' }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; EMAIL:</span>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(false); }}
                onKeyDown={playClickSound}
                placeholder="your@email.com"
                required
                className="flex-1 bg-transparent outline-none placeholder-[#4ADE80]/30 caret-[#4ADE80]"
                style={{ color: '#4ADE80', fontFamily: 'inherit' }}
              />
            </div>

            {/* SUBJECT field */}
            <div className="flex gap-3 items-start" style={{ color: '#4ADE80' }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; SUBJECT:</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                onKeyDown={playClickSound}
                placeholder="Re: Internship opportunity"
                required
                className="flex-1 bg-transparent outline-none placeholder-[#4ADE80]/30 caret-[#4ADE80]"
                style={{ color: '#4ADE80', fontFamily: 'inherit' }}
              />
            </div>

            {/* MESSAGE field */}
            <div className="flex gap-3 items-start" style={{ color: '#4ADE80' }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; MESSAGE:</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={playClickSound}
                placeholder="Type your transmission here..."
                rows={5}
                required
                className="flex-1 bg-transparent outline-none resize-none placeholder-[#4ADE80]/30 caret-[#4ADE80]"
                style={{ color: '#4ADE80', fontFamily: 'inherit' }}
              />
            </div>

            {/* Error Messages */}
            {emailError && (
              <div className="text-[#ef4444] mt-2 mb-4">
                &gt; ERROR: Invalid transmission address.
              </div>
            )}
            {error && (
              <div className="text-[#ef4444] mt-2 mb-4">
                &gt; TRANSMISSION FAILED. CHECK CONNECTION.
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSending}
              className="w-full py-3 text-[0.65rem] tracking-widest uppercase transition-all duration-300 group disabled:opacity-50"
              style={{
                background: '#0D0A0B',
                border: '1px solid #4ADE80',
                color: '#4ADE80',
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => {
                if (!isSending) {
                  (e.currentTarget as HTMLButtonElement).style.background = '#4ADE80';
                  (e.currentTarget as HTMLButtonElement).style.color = '#0D0A0B';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSending) {
                  (e.currentTarget as HTMLButtonElement).style.background = '#0D0A0B';
                  (e.currentTarget as HTMLButtonElement).style.color = '#4ADE80';
                }
              }}
            >
              {isSending ? (
                <>
                  &gt; TRANSMITTING...<span className="cursor-blink">█</span>
                </>
              ) : (
                '&gt; TRANSMIT MESSAGE_'
              )}
            </button>
          </motion.form>
        ) : (
          <div className="space-y-3 py-2">
            {SUCCESS_LINES.slice(0, visibleLines).map((line, i) => (
              <p
                key={i}
                className="terminal-line-in"
                style={{ color: '#4ADE80', animationDelay: `${i * 0.05}s` }}
              >
                {line}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Social Link ───────────────────────────────────────────────────────────────

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-8 py-4 border border-sand rounded-full font-mono text-[0.6rem] uppercase tracking-widest text-ink transition-all duration-300 hover:border-rose hover:-translate-y-1 hover:shadow-lg hover:shadow-rose/5"
      style={{ background: 'transparent' }}
    >
      <span className="text-rose">{icon}</span>
      <span>{label}</span>
    </a>
  );
}

// ─── Main Contact Section ──────────────────────────────────────────────────────

export default function Contact() {
  const [isTransmitting, setIsTransmitting] = useState(false);

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 bg-cream overflow-hidden"
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <span className="font-display italic text-[35vw] leading-none text-white/[0.03] select-none">
          hello
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <p className="font-mono text-[0.7rem] text-rose tracking-widest uppercase mb-4">
            — Contact
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-ink leading-tight mb-4">
            Get in <em className="italic">touch</em>
          </h2>
          <p className="font-mono text-sm text-muted max-w-md">
            Open to internships, collaborations, and good conversations.
          </p>
        </motion.div>

        {/* Two-column: model left + form right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch mb-16">

          {/* Left — 3D Model (hidden on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="hidden lg:block w-full min-h-[480px]"
          >
            <RetroComputer3D isTransmitting={isTransmitting} />
          </motion.div>

          {/* Right — Terminal Form (full width on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="w-full"
          >
            <TerminalForm onTransmit={() => setIsTransmitting(true)} />
          </motion.div>
        </div>


        {/* Social links + email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-8"
        >
          <a
            href="mailto:kaleliruveyda@gmail.com"
            className="font-display italic text-2xl md:text-4xl text-rose border-b border-rose pb-1 hover:opacity-70 transition-opacity"
          >
            kaleliruveyda@gmail.com
          </a>

          <div className="flex flex-wrap justify-center gap-4">
            <SocialLink href="https://www.linkedin.com/in/ruveyda-kaleli/" icon={<LinkedinIcon />} label="LinkedIn" />
            <SocialLink href="https://instagram.com/zeynepkaleliiiii" icon={<InstagramIcon />} label="Instagram" />
            <SocialLink href="https://github.com/rubykaleli" icon={<GithubIcon />} label="GitHub" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
