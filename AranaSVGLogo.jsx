import React from 'react';

const LOGO_URL = 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/b22f72066_2026-05-1881125PM-Photoroom.png';

export default function AranaSVGLogo({ className = '', symbolOnly = false }) {
  if (symbolOnly) {
    return (
      <img src="https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/e3ca8990a___2026-05-19__10556_AM-Photoroom.png"

      alt="De Arana"
      className={className}
      style={{ objectFit: 'cover', objectPosition: 'center top' }} />);


  }

  return (
    <img
      src={LOGO_URL}
      alt="De Arana — Wearable Architecture"
      className={className}
      style={{}} />);


}