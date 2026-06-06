import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const materials = [
  { name: '18K Yellow Gold', use: 'Primary · Collection I' },
  { name: '18K White Gold', use: 'Structural pieces · The Vault' },
  { name: '18K Rose Gold', use: 'The Shell · softer tension' },
  { name: 'Sterling Silver', use: 'Oxidised · The Web' },
  { name: 'Black Onyx', use: 'Stone inlay · structural anchor' },
  { name: 'Cultured Pearl', use: 'The Threshold · membrane node' },
];

export default function MaterialsSection({ craftImage }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="materials" className="relative py-28 md:py-44 px-8 md:px-16 overflow-hidden"
      style={{ background: '#060605' }}>
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left — materials list */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1 }}
            >
              <p className="micro-label mb-8">Materials</p>
              <h2 className="font-heading font-light leading-[1.1] mb-14"
                style={{ fontSize: 'clamp(32px, 4vw, 52px)', color: '#f0ebe2' }}>
                Engineered with the rigour<br />of a{' '}
                <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>building</em>
              </h2>
            </motion.div>

            <div>
              {materials.map((mat, i) => (
                <motion.div
                  key={mat.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.09 }}
                  className="group flex items-baseline justify-between py-5 cursor-default"
                  style={{ borderBottom: '0.5px solid rgba(184,151,90,0.07)', transition: 'border-color 0.4s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(184,151,90,0.22)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(184,151,90,0.07)'}
                >
                  <span className="font-heading text-lg md:text-xl font-light transition-all duration-500 group-hover:tracking-wider"
                    style={{ color: '#f0ebe2' }}>{mat.name}</span>
                  <span className="font-body text-[9px] tracking-[0.22em] uppercase"
                    style={{ color: 'rgba(184,151,90,0.4)' }}>{mat.use}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-14 p-8"
              style={{ border: '0.5px solid rgba(184,151,90,0.1)', background: 'rgba(184,151,90,0.02)' }}
            >
              <p className="micro-label mb-4">Certification</p>
              <p className="font-heading text-[14px] font-light leading-[1.9]"
                style={{ color: 'rgba(240,235,226,0.4)' }}>
                Every piece carries a Certificate of Structure — documenting the archetype,
                edition number, material specification, and structural diagram.
              </p>
            </motion.div>
          </div>

          {/* Right — craft image, full dark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.6, delay: 0.3 }}
            className="relative overflow-hidden"
            style={{ aspectRatio: '4/5' }}
          >
            <img
              src={craftImage}
              alt="De Arana craftsmanship"
              className="w-full h-full object-cover transition-transform duration-[1.2s] hover:scale-[1.03]"
              style={{ filter: 'brightness(0.65) saturate(0.6)' }}
            />
            {/* Bottom vignette */}
            <div className="absolute bottom-0 left-0 right-0 h-24"
              style={{ background: 'linear-gradient(to top, #060605, transparent)' }} />
            {/* Overlay text */}
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-heading italic text-[15px] font-light leading-[1.7]"
                style={{ color: 'rgba(240,235,226,0.45)' }}>
                "Engineered with the rigour of a building."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
