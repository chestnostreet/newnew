import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ManifestoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-32 md:py-48 px-8 md:px-16 overflow-hidden"
      style={{ background: '#060605' }}>
      <div ref={ref} className="max-w-4xl mx-auto text-center">

        <motion.p
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="micro-label mb-14">The Manifesto</motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="font-heading font-light leading-[1.2]"
          style={{ fontSize: 'clamp(32px, 5vw, 60px)', color: '#f0ebe2' }}>
          The body is the{' '}
          <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>first site.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.35 }}
          className="font-body text-[10px] font-medium tracking-[0.22em] uppercase mt-8"
          style={{ color: 'rgba(184,151,90,0.5)' }}>
          We ask what structure nature would build — and we make it from gold.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-heading font-light text-[15px] leading-[1.9] mt-8 max-w-2xl mx-auto"
          style={{ color: 'rgba(240,235,226,0.38)' }}>
          De Arana is wearable architecture. Each piece is a structural system — engineered
          with the precision of a building, worn against skin. Jewellery as tensile form.
          Architecture as ornament.
        </motion.p>

      </div>
    </section>
  );
}
