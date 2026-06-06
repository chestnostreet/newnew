import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ProductCard({ product, index, onSelect }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(false);

  const offsets = [0, 48, -24, 64, 16];
  const topOffset = offsets[index % offsets.length];

  return (
    <motion.div
      ref={ref}
      initial={{ y: 60, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      style={{ marginTop: `${topOffset}px` }}
      className="group cursor-pointer"
      onClick={() => onSelect?.(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container — full dark, no light bg */}
      <div className="relative overflow-hidden mb-5"
        style={{ background: '#0e0e0c', aspectRatio: '3/4' }}>
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        {product.images?.[1] && (
          <motion.img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className="absolute inset-0 w-full h-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
        {/* Gold reveal line on hover */}
        <motion.div
          className="absolute bottom-0 left-0 h-px"
          style={{ background: 'rgba(184,151,90,0.6)' }}
          initial={{ width: 0 }}
          animate={{ width: hovered ? '100%' : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Subtle corner mark */}
        <div className="absolute top-4 right-4 font-body text-[8px] tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ color: 'rgba(184,151,90,0.5)' }}>View</div>
      </div>

      <div className="space-y-2 px-1">
        <p className="font-body text-[9px] tracking-[0.32em] uppercase"
          style={{ color: 'rgba(184,151,90,0.45)' }}>{product.number}</p>
        <h3 className="font-heading text-xl md:text-2xl font-light"
          style={{ color: '#f0ebe2' }}>The <em className="italic">{product.name}</em></h3>
        <p className="font-body text-[11px] leading-relaxed"
          style={{ color: 'rgba(240,235,226,0.38)' }}>{product.material} · {product.weight}</p>
        <p className="font-heading text-base tracking-wide mt-1"
          style={{ color: 'rgba(184,151,90,0.8)' }}>{product.price}</p>
      </div>
    </motion.div>
  );
}
