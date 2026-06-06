import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const commissionSteps = [
  { num: 'I', title: 'Brief Call — 45 min', text: 'We understand your body, your relationship to architecture, your intended use.' },
  { num: 'II', title: 'Structural Proposal', text: 'We present the structural concept — diagram, material specification, weight, dimensions.' },
  { num: 'III', title: 'Design Development', text: 'Three rounds of 3D model and physical wax mock-up review.' },
  { num: 'IV', title: 'Cast & Deliver', text: 'Single lost-wax cast. Hand finished. 8–14 weeks with Certificate of Structure.' },
];

export default function CommissionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="commission" className="relative py-28 md:py-48 px-8 md:px-16"
      style={{ background: '#060605' }}>
      <div ref={ref} className="max-w-4xl mx-auto">

        {/* Header — left-aligned like Oxman, not centered */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <p className="micro-label mb-6">Bespoke Commission</p>
          <h2 className="font-heading font-light leading-[1.1]"
            style={{ fontSize: 'clamp(36px, 5vw, 62px)', color: '#f0ebe2' }}>
            A piece built only{' '}
            <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>for you</em>
          </h2>
          <p className="font-heading text-[15px] font-light leading-[1.9] mt-8 max-w-lg"
            style={{ color: 'rgba(240,235,226,0.42)' }}>
            Every architectural spatial archetype can become a commission.
            You choose the archetype — vault, shell, lattice, web, threshold, or propose a new one.
          </p>
        </motion.div>

        {/* Steps grid — dark cells, gold numerals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] mb-20"
          style={{ background: 'rgba(184,151,90,0.06)' }}>
          {commissionSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.12 }}
              className="p-10 group cursor-default"
              style={{ background: '#060605', transition: 'background 0.6s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#0a0a08'}
              onMouseLeave={e => e.currentTarget.style.background = '#060605'}
            >
              <span className="font-heading text-[13px] italic block mb-5"
                style={{ color: 'rgba(184,151,90,0.35)' }}>{step.num}</span>
              <h3 className="font-heading text-[18px] font-light mb-3"
                style={{ color: '#f0ebe2' }}>{step.title}</h3>
              <p className="font-body text-[11px] leading-[1.8]"
                style={{ color: 'rgba(240,235,226,0.38)' }}>{step.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Pull quote */}
        <motion.blockquote
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          className="pl-10 mb-16"
          style={{ borderLeft: '0.5px solid rgba(184,151,90,0.2)' }}
        >
          <p className="font-heading font-light italic leading-[1.7]"
            style={{ fontSize: 'clamp(16px, 1.8vw, 20px)', color: 'rgba(240,235,226,0.3)' }}>
            "The body is the site. The archetype is the brief. The structure is the design."
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-col items-start gap-6"
        >
          <button className="btn-silk">Request a Commission Brief</button>
          <p className="font-body text-[9px] tracking-[0.2em]"
            style={{ color: 'rgba(184,151,90,0.35)' }}>
            From AED 25,000 · 8–14 weeks · Dubai Studio
          </p>
        </motion.div>
      </div>
    </section>
  );
}
