import React from 'react';
import { motion } from 'framer-motion';

const items = [
  'Woven Form', '·', 'Structural Jewellery', '·', 'Tela', '·', '18K Gold',
  '·', 'Hand Cast', '·', 'Tensile', '·', 'Memory in Metal',
  '·', 'Wearable Architecture', '·', 'The Body — The Site', '·', 'Limited Edition', '·', 'Dubai',
];

export default function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden py-5" style={{
      borderTop: '0.5px solid rgba(184,151,90,0.08)',
      borderBottom: '0.5px solid rgba(184,151,90,0.08)',
      background: '#080807',
    }}>
      <motion.div
        animate={{ x: [0, -1800] }}
        transition={{ repeat: Infinity, duration: 50, ease: 'linear' }}
        className="flex whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-body text-[9px] tracking-[0.32em] uppercase mx-6"
            style={{ color: item === '·' ? 'rgba(184,151,90,0.3)' : 'rgba(240,235,226,0.22)' }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
