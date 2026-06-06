import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  { num: 'I', title: 'Structural Drawing', text: 'The piece begins as a structural diagram — load paths, nodes, spans. Not a sketch. A diagram of forces.' },
  { num: 'II', title: 'Parametric Modelling', text: '3D model built in structural modelling software. The geometry is derived from the structural logic.' },
  { num: 'III', title: 'Wax Milling', text: 'CNC milling produces a wax positive to 0.1mm tolerance. The wax is the exact form of the final piece.' },
  { num: 'IV', title: 'Lost-Wax Cast', text: 'Investment cast in 18K gold. The wax is destroyed. The gold takes its exact form. One pour per piece.' },
  { num: 'V', title: 'Finish & Number', text: 'Hand-finished. Edition number engraved. Certificate of Structure included.' },
];

export default function MakingSection({ makingImage }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="making" className="relative overflow-hidden"
      style={{ background: '#080807' }}>

      {/* Oxman-style: full-bleed image behind */}
      {makingImage && (
        <div className="absolute inset-0 z-0">
          <img src={makingImage} alt="The making process"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.12) saturate(0.4)' }} />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(8,8,7,0.95) 50%, rgba(8,8,7,0.7) 100%)' }} />
        </div>
      )}

      <div ref={ref} className="relative z-10 py-28 md:py-44 px-8 md:px-16">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="mb-20"
          >
            <p className="micro-label mb-6">The Making</p>
            <h2 className="font-heading font-light leading-[1.1]"
              style={{ fontSize: 'clamp(32px, 4.5vw, 58px)', color: '#f0ebe2', maxWidth: 560 }}>
              Hand cast in Dubai.{' '}
              <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>Lost-wax.</em> Always.
            </h2>
          </motion.div>

          {/* Vertical timeline — dark, minimal */}
          <div className="relative">
            {/* Vertical gold line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[11px] top-0 bottom-0 origin-top hidden md:block"
              style={{ width: '0.5px', background: 'linear-gradient(to bottom, rgba(184,151,90,0.35), rgba(184,151,90,0.05))' }}
            />

            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -24 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.14 }}
                className="relative flex gap-10 items-start py-9"
                style={{ borderBottom: i < steps.length - 1 ? '0.5px solid rgba(184,151,90,0.06)' : 'none' }}
              >
                {/* Diamond node */}
                <div className="relative z-10 flex-shrink-0 flex items-center justify-center"
                  style={{ width: 24, height: 24 }}>
                  <div className="w-[5px] h-[5px] rotate-45"
                    style={{
                      background: i === steps.length - 1 ? 'rgba(184,151,90,0.8)' : 'transparent',
                      border: '0.5px solid rgba(184,151,90,0.5)',
                    }} />
                </div>
                <div>
                  <span className="font-heading text-[12px] italic"
                    style={{ color: 'rgba(184,151,90,0.4)' }}>{step.num}</span>
                  <h3 className="font-heading text-[18px] font-light mt-1 mb-2"
                    style={{ color: '#f0ebe2' }}>{step.title}</h3>
                  <p className="font-body text-[12px] leading-[1.85] max-w-md"
                    style={{ color: 'rgba(240,235,226,0.38)' }}>{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
