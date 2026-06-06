import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ProductCard from './ProductCard';

export default function CollectionSection({
  products, onProductSelect,
  collectionNum = 'Collection I', collectionTitle = 'The Nest',
  collectionSubtitle = 'Collection', collectionMeta = '3 Pieces · Dubai · 2026',
  collectionTagline = '', videoUrl = null
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="collection" className="relative py-28 md:py-40 px-8 md:px-16 overflow-hidden"
      style={{ background: '#080807' }}>

      {/* Full-width video — Oxman style, edge-to-edge */}
      {videoUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="mb-20 -mx-8 md:-mx-16 overflow-hidden relative"
          style={{ maxHeight: '70vh' }}
        >
          <video autoPlay muted loop playsInline
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.7) saturate(0.7)', maxHeight: '70vh' }}>
            <source src={videoUrl} type="video/mp4" />
          </video>
          {/* Bottom fade into bg */}
          <div className="absolute bottom-0 left-0 right-0 h-32"
            style={{ background: 'linear-gradient(to top, #080807, transparent)' }} />
        </motion.div>
      )}

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="micro-label mb-4">{collectionNum}</p>
            <h2 className="font-heading font-light leading-[1.1]"
              style={{ fontSize: 'clamp(36px, 5vw, 62px)', color: '#f0ebe2' }}>
              {collectionTitle}{' '}
              <em className="italic" style={{ color: 'rgba(240,235,226,0.32)' }}>{collectionSubtitle}</em>
            </h2>
            <p className="font-body text-[10px] tracking-[0.22em] uppercase mt-4"
              style={{ color: 'rgba(184,151,90,0.4)' }}>{collectionMeta}</p>
            {collectionTagline && (
              <p className="font-heading text-base italic font-light mt-3"
                style={{ color: 'rgba(240,235,226,0.35)' }}>{collectionTagline}</p>
            )}
          </div>
          {/* Edition counter */}
          <div className="font-body text-[9px] tracking-[0.3em] uppercase text-right"
            style={{ color: 'rgba(184,151,90,0.3)' }}>
            {products.length} Pieces<br />Limited Edition
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mb-16" style={{ height: '0.5px', background: 'rgba(184,151,90,0.08)' }} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20 md:gap-x-14 md:gap-y-28">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onSelect={onProductSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
