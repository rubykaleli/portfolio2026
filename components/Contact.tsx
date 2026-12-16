'use client';

import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import dynamic from 'next/dynamic';
import { useState, FormEvent } from 'react';
import { SITE_URL } from '@/lib/site';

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
const WebsiteIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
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

  const terminalColor = '#a78bfa'; // violet-400 matching our accent
  const terminalBorder = '#27272a';
  const terminalBg = '#0c0c0f';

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
      className="w-full rounded-xl font-mono text-sm overflow-hidden"
      style={{ background: terminalBg, border: `1px solid ${terminalBorder}` }}
    >
      {/* Terminal header bar */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: terminalBorder, background: '#111114' }}
      >
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-[0.6rem] tracking-widest uppercase" style={{ color: terminalColor, opacity: 0.7 }}>
          TERMINAL_v1.0 — incoming transmission
        </span>
      </div>

      <div className="p-5 md:p-7 space-y-5">
        {/* Blinking cursor line */}
        <div className="flex items-center gap-2" style={{ color: terminalColor }}>
          <span className="opacity-60">&gt;</span>
          <span>establishing connection...</span>
          <span className="cursor-blink inline-block w-[0.55em] h-[1em] align-middle" style={{ background: terminalColor }} />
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
            <div className="flex gap-3 items-center" style={{ color: terminalColor }}>
              <span className="opacity-50 shrink-0">&gt; TO:</span>
              <span className="opacity-80">zeynepkaleli88@gmail.com</span>
            </div>

            {/* NAME field */}
            <div className="flex gap-3 items-start" style={{ color: terminalColor }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; NAME:</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={playClickSound}
                placeholder="Your name"
                required
                className="flex-1 bg-transparent outline-none caret-[var(--accent-light)]"
                style={{ color: terminalColor, fontFamily: 'inherit', ['--tw-placeholder-opacity' as string]: '0.3' }}
              />
            </div>

            {/* EMAIL field */}
            <div className="flex gap-3 items-start" style={{ color: terminalColor }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; EMAIL:</span>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(false); }}
                onKeyDown={playClickSound}
                placeholder="your@email.com"
                required
                className="flex-1 bg-transparent outline-none caret-[var(--accent-light)]"
                style={{ color: terminalColor, fontFamily: 'inherit' }}
              />
            </div>

            {/* SUBJECT field */}
            <div className="flex gap-3 items-start" style={{ color: terminalColor }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; SUBJECT:</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                onKeyDown={playClickSound}
                placeholder="Re: Internship opportunity"
                required
                className="flex-1 bg-transparent outline-none caret-[var(--accent-light)]"
                style={{ color: terminalColor, fontFamily: 'inherit' }}
              />
            </div>

            {/* MESSAGE field */}
            <div className="flex gap-3 items-start" style={{ color: terminalColor }}>
              <span className="opacity-50 shrink-0 pt-[2px]">&gt; MESSAGE:</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={playClickSound}
                placeholder="Type your transmission here..."
                rows={5}
                required
                className="flex-1 bg-transparent outline-none resize-none caret-[var(--accent-light)]"
                style={{ color: terminalColor, fontFamily: 'inherit' }}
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
              className="w-full py-3 text-[0.65rem] tracking-widest uppercase transition-all duration-300 rounded-lg disabled:opacity-50"
              style={{
                background: 'transparent',
                border: `1px solid ${terminalColor}`,
                color: terminalColor,
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => {
                if (!isSending) {
                  (e.currentTarget as HTMLButtonElement).style.background = `linear-gradient(135deg, var(--accent), var(--accent-warm))`;
                  (e.currentTarget as HTMLButtonElement).style.color = '#ffffff';
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'transparent';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSending) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.color = terminalColor;
                  (e.currentTarget as HTMLButtonElement).style.borderColor = terminalColor;
                }
              }}
            >
              {isSending ? (
                <>
                  &gt; TRANSMITTING...<span className="cursor-blink">█</span>
                </>
              ) : (
                '> TRANSMIT MESSAGE_'
              )}
            </button>
          </motion.form>
        ) : (
          <div className="space-y-3 py-2">
            {SUCCESS_LINES.slice(0, visibleLines).map((line, i) => (
              <p
                key={i}
                className="terminal-line-in"
                style={{ color: terminalColor, animationDelay: `${i * 0.05}s` }}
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
      className="flex items-center gap-3 px-8 py-4 border border-[#27272a] rounded-full font-mono text-[0.6rem] uppercase tracking-widest text-[#fafafa] transition-all duration-300 hover:border-[var(--accent)] hover:-translate-y-1 hover:shadow-lg"
      style={{ background: 'transparent' }}
    >
      <span style={{ color: 'var(--accent-light)' }}>{icon}</span>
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
      className="relative min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 bg-[#09090b] overflow-hidden"
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <span className="font-display italic text-[35vw] leading-none text-white/[0.02] select-none">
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
          <p className="font-mono text-[0.7rem] tracking-widest uppercase mb-4" style={{ color: 'var(--accent-light)' }}>
            — Contact
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-[#fafafa] leading-tight mb-4">
            Get in <em className="italic gradient-text">touch</em>
          </h2>
          <p className="font-mono text-sm text-[#71717a] max-w-md">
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
            href="mailto:zeynepkaleli88@gmail.com"
            className="font-display italic text-2xl md:text-4xl gradient-text pb-1 hover:opacity-70 transition-opacity border-b border-[var(--accent)]"
          >
            zeynepkaleli88@gmail.com
          </a>

          <div className="flex flex-wrap justify-center gap-4">
            <SocialLink href={SITE_URL} icon={<WebsiteIcon />} label="Portfolio" />
            <SocialLink href="https://www.linkedin.com/in/ruveyda-kaleli/" icon={<LinkedinIcon />} label="LinkedIn" />
            <SocialLink href="https://instagram.com/zeynepkaleliiiii" icon={<InstagramIcon />} label="Instagram" />
            <SocialLink href="https://github.com/rubykaleli" icon={<GithubIcon />} label="GitHub" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
