import React, { useState, useEffect } from 'react';

export default function Cake3D({ onCut }) {
  const [isCut, setIsCut] = useState(false);

  const handleTap = () => {
    if (isCut) return;
    setIsCut(true);
    
    // Slight delay to allow animation to start before triggering the callback
    setTimeout(() => {
      if (onCut) onCut();
    }, 1000);
  };

  return (
    <div className="cake-wrapper animate-float" onClick={handleTap}>
      <div className="cake">
        
        {/* Left half of the cake */}
        <div 
          className={`cake-layer ${isCut ? 'cake-cut-left' : ''}`}
          style={{ width: '100%', height: '80px', transformOrigin: 'left bottom' }}
        >
          <div className="cake-frosting" />
          <div className="candle">
            <div className={`flame ${isCut ? 'extinguished' : ''}`} />
          </div>
        </div>

        {/* Right half overlay (for the split effect) */}
        <div 
          className={`cake-layer ${isCut ? 'cake-cut-right' : ''}`}
          style={{ width: '50%', height: '80px', right: 0, left: 'auto', transformOrigin: 'right bottom', background: '#2a2a35' }}
        >
          <div className="cake-frosting" style={{ borderRadius: '0 10px 5px 0' }} />
        </div>

        {/* Text 19 on cake */}
        <div style={{
          position: 'absolute',
          top: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--accent)',
          fontSize: '1.5rem',
          fontWeight: 800,
          textShadow: '0 0 10px var(--accent-glow)',
          pointerEvents: 'none',
          opacity: isCut ? 0 : 1,
          transition: 'opacity 0.3s'
        }}>
          19
        </div>

      </div>
    </div>
  );
}
