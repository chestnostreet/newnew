import React from 'react';
import AranaSVGLogo from './AranaSVGLogo';

export default function Footer() {
  return (
    <footer className="py-20 px-8 md:px-16"
      style={{
        background: '#040403',
        borderTop: '0.5px solid rgba(184,151,90,0.07)',
      }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 mb-16">
          <div>
            <AranaSVGLogo symbolOnly className="h-9 w-9 mb-6" style={{ opacity: 0.5 }} />
            <p className="font-body text-[11px] leading-[1.9] max-w-xs"
              style={{ color: 'rgba(240,235,226,0.3)' }}>
              Wearable architecture. The same structural logic, the same methodology —
              Woven Tectonic — applied at the scale of the body.
            </p>
          </div>

          <div>
            <p className="micro-label mb-7">Navigate</p>
            <div className="space-y-4">
              {['Collection', 'Philosophy', 'Materials', 'The Making', 'Commission'].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const id = link.toLowerCase().replace('the ', '').replace(' ', '');
                    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block font-body text-[11px] transition-colors duration-500"
                  style={{ color: 'rgba(240,235,226,0.28)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'rgba(184,151,90,0.7)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,235,226,0.28)'}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="micro-label mb-7">Contact</p>
            <div className="space-y-4">
              {['Dubai, UAE', 'studio@dearana.com', 'By appointment only'].map((item) => (
                <p key={item} className="font-body text-[11px]"
                  style={{ color: 'rgba(240,235,226,0.28)' }}>{item}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8"
          style={{ borderTop: '0.5px solid rgba(184,151,90,0.05)' }}>
          <p className="font-body text-[9px] tracking-[0.2em]"
            style={{ color: 'rgba(240,235,226,0.18)' }}>
            © 2025 De Arana — All rights reserved
          </p>
          <p className="font-body text-[9px] tracking-[0.2em] italic"
            style={{ color: 'rgba(184,151,90,0.2)' }}>
            The body is the site
          </p>
        </div>
      </div>
    </footer>
  );
}
