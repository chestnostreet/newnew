import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import AranaSVGLogo from './AranaSVGLogo';

const navLinks = [
  { label: 'Collection', href: '#collection' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Materials', href: '#materials' },
  { label: 'The Making', href: '#making' },
  { label: 'Commission', href: '#commission' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-8 md:px-16"
        style={{
          background: scrolled ? 'rgba(8,8,7,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '0.5px solid rgba(184,151,90,0.08)' : 'none',
          transition: 'background 0.8s, backdrop-filter 0.8s, border 0.8s',
        }}
      >
        <button onClick={() => handleNavClick('#hero')} className="flex items-center">
          <AranaSVGLogo symbolOnly className="h-9 w-9" style={{ filter: 'brightness(1.1)' }} />
        </button>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="group relative font-body text-[9px] tracking-[0.35em] uppercase"
              style={{ color: 'rgba(240,235,226,0.45)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'rgba(240,235,226,0.9)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,235,226,0.45)'}
            >
              {link.label}
              <span className="block absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-500"
                style={{ background: 'rgba(184,151,90,0.5)' }} />
            </button>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden flex flex-col gap-[5px] p-1"
        >
          <span className="w-5 h-px" style={{ background: 'rgba(240,235,226,0.6)' }} />
          <span className="w-3 h-px" style={{ background: 'rgba(240,235,226,0.6)' }} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
            style={{ background: 'rgba(8,8,7,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-8"
              style={{ color: 'rgba(240,235,226,0.5)' }}>
              <X className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  onClick={() => handleNavClick(link.href)}
                  className="font-heading text-4xl font-light tracking-[0.1em]"
                  style={{ color: 'rgba(240,235,226,0.7)' }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <p className="absolute bottom-10 micro-label">De Arana · Wearable Architecture</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
