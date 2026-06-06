import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const principles = [
  { num: 'I', title: 'Structure First', body: 'I start with a diagram, not a drawing. Where does the force go? Where is the tension? What is the minimum material that resolves this honestly? The form comes last — and only after the structure has earned it.' },
  { num: 'II', title: 'The Body as Site', body: "In architecture the site shapes the building. The body is my site — its geometry, its movement, its warmth. I don't put a piece on the body. I design a piece that responds to it." },
  { num: 'III', title: 'Nature as Algorithm', body: "The spider didn't choose her web's geometry. It was computed — refined across millions of generations until nothing could be removed without losing something essential. That's the standard I hold every piece to." },
  { num: 'IV', title: 'Limited Existence', body: 'Every structure built is a singular event — specific to its site, its moment, its maker. A De Arana piece carries the same condition. Made to order. Never repeated. Gold holds memory differently than concrete. But both record time.' },
];

export default function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="philosophy" className="relative py-32 md:py-48 px-8 md:px-20"
      style={{ background: '#080807' }}>
      <div ref={ref} className="max-w-[1100px] mx-auto">

        <motion.span
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="micro-label block mb-14"
        >The Philosophy</motion.span>

        {/* Oxman-style massive opening line */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading font-light leading-[1.05] mb-16"
          style={{ fontSize: 'clamp(40px, 5.5vw, 68px)', color: '#f0ebe2', maxWidth: 820 }}
        >
          Architecture applied to the body —{' '}
          <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>not as metaphor. As method.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-heading font-light leading-[1.95] mb-24 max-w-[600px]"
          style={{ fontSize: 18, color: 'rgba(240,235,226,0.45)' }}
        >
          I studied architecture before I made jewellery. That order matters.
          I never stopped thinking structurally — about how things hold, how forces travel,
          how a form earns its shape.{' '}
          <em className="italic" style={{ color: 'rgba(240,235,226,0.65)' }}>
            De Arana is what happens when that thinking is structured in gold.
          </em>
          <span className="block mt-4 font-body text-[9px] tracking-[0.3em] uppercase not-italic"
            style={{ color: 'rgba(184,151,90,0.45)' }}>— De Arana, Founder</span>
        </motion.p>

        {/* Hairline rule */}
        <div className="mb-16" style={{ height: '0.5px', background: 'rgba(184,151,90,0.08)' }} />

        {/* 4-principle grid — dark cells, gold roman numerals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 mb-24"
          style={{ border: '0.5px solid rgba(184,151,90,0.08)' }}
        >
          {principles.map((p, i) => (
            <div key={p.num} className="p-10 md:p-12 group"
              style={{
                borderBottom: '0.5px solid rgba(184,151,90,0.08)',
                borderRight: i % 2 === 0 ? '0.5px solid rgba(184,151,90,0.08)' : 'none',
                transition: 'background 0.6s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(184,151,90,0.02)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span className="font-heading text-[13px] italic block mb-5"
                style={{ color: 'rgba(184,151,90,0.25)' }}>{p.num}</span>
              <p className="font-heading text-[19px] font-light mb-4" style={{ color: '#f0ebe2' }}>{p.title}</p>
              <p className="font-heading text-[14px] font-light leading-[1.9]"
                style={{ color: 'rgba(240,235,226,0.38)' }}>{p.body}</p>
            </div>
          ))}
        </motion.div>

        {/* Pull quote — Oxman style: one large italic line */}
        <motion.blockquote
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="pl-10 mb-24"
          style={{ borderLeft: '0.5px solid rgba(184,151,90,0.25)' }}
        >
          <p className="font-heading font-light italic leading-[1.7]"
            style={{ fontSize: 'clamp(17px, 2vw, 22px)', color: 'rgba(240,235,226,0.35)' }}>
            "The web is not the spider's decoration —
            it is its architecture, its shelter, its memory.
            We build the same way."
          </p>
        </motion.blockquote>

        {/* Two columns */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-24"
        >
          {[
            { label: 'The Spider System', heading: <>380 million years<br />of <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>optimisation</em></>, body: 'The orb-weaver does not design. She computes — running structural solutions across generations until only the most efficient geometry survives. Radial threads carry load. Spiral silk distributes force. No element bends. No material is wasted. Every thread resolves a force. This is the structural logic at the heart of every De Arana piece.' },
            { label: 'Computational Design', heading: <>Nature is<br />our <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>algorithm</em></>, body: 'Form does not begin with vision. It begins with a question — what structure does this force demand? The answer is found through generative thinking, topological optimisation, and the form-finding logic embedded in every living system. We do not invent the answer. We learn to ask the right question.' },
          ].map((col) => (
            <div key={col.label}>
              <p className="font-body text-[9px] tracking-[0.3em] uppercase mb-5 flex items-center gap-3"
                style={{ color: 'rgba(184,151,90,0.4)' }}>
                <span style={{ display: 'inline-block', width: 16, height: '0.5px', background: 'rgba(184,151,90,0.4)' }} />
                {col.label}
              </p>
              <h3 className="font-heading font-light leading-[1.1] mb-6" style={{ fontSize: 'clamp(26px, 2.8vw, 34px)', color: '#f0ebe2' }}>
                {col.heading}
              </h3>
              <p className="font-heading text-[14px] font-light leading-[1.95]"
                style={{ color: 'rgba(240,235,226,0.38)' }}>{col.body}</p>
            </div>
          ))}
        </motion.div>

        {/* Three laws */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ border: '0.5px solid rgba(184,151,90,0.08)' }}
        >
          {[
            { num: 'I.', title: 'Structure before beauty', body: 'Beauty is what structural honesty looks like. We do not apply it. We derive it.' },
            { num: 'II.', title: 'Nature before intuition', body: 'Four billion years of engineering, peer-reviewed by extinction. We read it as a brief.' },
            { num: 'III.', title: 'Algorithm before hand', body: 'The system generates the form. The goldsmith makes it permanent. In that order, always.' },
          ].map((law, i) => (
            <div key={law.num} className="px-8 py-10 text-center"
              style={{ borderRight: i < 2 ? '0.5px solid rgba(184,151,90,0.08)' : 'none' }}>
              <div className="font-heading font-light italic leading-none mb-4"
                style={{ fontSize: 40, color: 'rgba(184,151,90,0.08)' }}>{law.num}</div>
              <p className="font-body text-[8.5px] font-medium tracking-[0.22em] uppercase mb-3"
                style={{ color: 'rgba(184,151,90,0.5)' }}>{law.title}</p>
              <p className="font-heading text-[13.5px] font-light leading-[1.8]"
                style={{ color: 'rgba(240,235,226,0.28)' }}>{law.body}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
