import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function ProductDetailModal({ product, onClose }) {
  const images = product?.images || [];
  const shuffledImages = [...images].sort(() => Math.random() - 0.5);
  const [activeIdx, setActiveIdx] = useState(0);
  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] bg-white overflow-y-auto">
        
        <button
          onClick={onClose}
          className="fixed top-6 right-6 z-[110] w-10 h-10 flex items-center justify-center text-[#1a1a1a] hover:text-accent transition-colors duration-500">
          
          <X className="w-5 h-5" />
        </button>

        <div className="min-h-screen flex flex-col lg:flex-row">
          {/* Image side */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:w-1/2 lg:sticky lg:top-0 lg:h-screen flex items-center justify-center p-6 md:p-10 opacity-100">
            
            <div className="flex flex-row gap-3 w-full" style={{ height: 'calc(100vh - 5rem)' }}>
              {/* Vertical thumbnail strip */}
              {images.length > 1 &&
              <div className="flex flex-col gap-2 flex-shrink-0 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 5rem)' }}>
                  {shuffledImages.map((img, i) =>
                <motion.button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={`w-16 h-16 flex-shrink-0 overflow-hidden border transition-all duration-300 ${
                  i === activeIdx ? 'border-[#1a1a1a]/40' : 'border-[#1a1a1a]/10 opacity-40 hover:opacity-70'}`
                  }>
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                    </motion.button>
                )}
                </div>
              }
              {/* Main image */}
              <div className="relative flex-1 overflow-hidden bg-white">
                <img src="https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/037cfb953_descending.png"
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover py-40" />
                
              </div>
            </div>
          </motion.div>

          {/* Info side */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="lg:w-1/2 flex flex-col justify-center px-8 md:px-16 py-16 lg:py-24">
            
            <p className="font-body text-[10px] tracking-[0.4em] uppercase text-[#7a7570] mb-4">
              The Wave Forms · {product.number}
            </p>

            <h2 className="font-heading text-4xl md:text-5xl font-extralight text-[#1a1a1a] mb-2">
              The <em className="italic">{product.name}</em>
            </h2>

            <p className="font-body text-xs text-[#7a7570] tracking-wider mb-8">
              {product.subtitle}
            </p>

            <div className="font-body text-sm text-[#6b6560] leading-[1.8] mb-12 max-w-md space-y-4">
              {product.customDescription ? (
                product.customDescription.split('\n\n').filter((l) => l.trim()).map((para, i) =>
                  <p key={i}>{para}</p>
                )
              ) : (
                product.description.split('\n').filter((l) => l.trim()).map((para, i) =>
                  <p key={i}>{para}</p>
                )
              )}
            </div>

            {/* Specs */}
            <div className="space-y-0 mb-12">
              {product.specs?.map((spec) =>
              <div
                key={spec.label}
                className="flex justify-between items-baseline py-3 border-b border-[#1a1a1a]/[0.08]">
                
                  <span className="font-body text-[10px] tracking-[0.2em] uppercase text-[#7a7570]">
                    {spec.label}
                  </span>
                  <span className="font-body text-xs text-[#1a1a1a]/70">
                    {spec.value}
                  </span>
                </div>
              )}
            </div>

            <p className="font-heading text-2xl font-light text-[#1a1a1a] mb-8">
              {product.price}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group relative font-body text-xs tracking-[0.25em] uppercase text-[#1a1a1a] border border-[#1a1a1a]/30 px-10 py-4 overflow-hidden transition-all duration-700 hover:border-[#1a1a1a]/60">
                <span className="relative z-10 group-hover:text-[#f0ede8] transition-colors duration-700">
                  Add to Cart
                </span>
                <div className="absolute inset-0 bg-[#1a1a1a] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </button>
              <button className="font-body text-xs tracking-[0.25em] uppercase text-[#6b6560] hover:text-[#1a1a1a] transition-colors duration-500 px-10 py-4">
                Enquire
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>);

}