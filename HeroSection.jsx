import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AranaSVGLogo from './AranaSVGLogo';

const HERO_VIDEO = 'https://media.base44.com/videos/public/69faf9bf22b66c1b2ecc7063/79a941e39_let_the_model_move_one_hand_and_head_to_show_the_pieces_let_her_move_genetly_as_professional_and_re_hrg030d4ykv4zduot8vt_1.mp4';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-10%']);

  return (
    <section ref={ref} id="hero" className="relative" style={{ minHeight: '100vh', overflow: 'hidden' }}>

      {/* Full-bleed video — Oxman style */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <video
          autoPlay muted loop playsInline
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.5) saturate(0.6)' }}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </motion.div>

      {/* Vignette overlays */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(8,8,7,0.7) 100%)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-64 z-[1]"
        style={{ background: 'linear-gradient(to top, #080807, transparent)' }} />
      <div className="absolute top-0 left-0 right-0 h-32 z-[1]"
        style={{ background: 'linear-gradient(to bottom, rgba(8,8,7,0.5), transparent)' }} />

      {/* Content — centered, Oxman-quiet */}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <AranaSVGLogo className="w-[min(380px,65vw)]" />
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 1.6 }}
          className="origin-center mt-10 mb-10"
          style={{ width: 80, height: '0.5px', background: 'rgba(184,151,90,0.4)' }}
        />

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.2 }}
          className="flex items-center gap-10"
        >
          <button
            onClick={() => document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' })}
            className="group font-body text-[9px] tracking-[0.45em] uppercase"
            style={{ color: 'rgba(240,235,226,0.45)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(240,235,226,0.9)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,235,226,0.45)'}
          >
            Explore Collection
            <span className="block h-px w-0 group-hover:w-full transition-all duration-700 mt-1.5"
              style={{ background: 'rgba(184,151,90,0.4)' }} />
          </button>
          <div style={{ width: '0.5px', height: 12, background: 'rgba(184,151,90,0.2)' }} />
          <button
            onClick={() => document.querySelector('#commission')?.scrollIntoView({ behavior: 'smooth' })}
            className="group font-body text-[9px] tracking-[0.45em] uppercase"
            style={{ color: 'rgba(240,235,226,0.45)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(240,235,226,0.9)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,235,226,0.45)'}
          >
            Commission a Piece
            <span className="block h-px w-0 group-hover:w-full transition-all duration-700 mt-1.5"
              style={{ background: 'rgba(184,151,90,0.4)' }} />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll pulse */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ scaleY: [0, 1, 0], opacity: [0, 0.5, 0] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
          className="origin-top"
          style={{ width: '0.5px', height: 40, background: 'rgba(184,151,90,0.6)' }}
        />
      </motion.div>
    </section>
  );
}
