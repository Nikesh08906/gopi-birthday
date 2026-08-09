import React, { useState } from 'react';
import { birthdayConfig } from '../config';
import Cake3D from '../components/Cake3D';

export default function Page2CakeSurprise({ onNext }) {
  const [phase, setPhase] = useState(0); 
  // 0: Initial wait text
  // 1: Cake visible
  // 2: Cake cut, button reveals
  // 3: Button clicked, transitioning to next

  // Transition from text to cake automatically
  React.useEffect(() => {
    if (phase === 0) {
      const timer = setTimeout(() => {
        setPhase(1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleCakeCut = () => {
    setPhase(2);
  };

  const handleNextClick = () => {
    setPhase(3);
    setTimeout(() => {
      onNext();
    }, 800); // allow transition animation
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      maxWidth: '600px',
      margin: '0 auto',
      textAlign: 'center',
      transition: 'opacity 0.8s, transform 0.8s',
      opacity: phase === 3 ? 0 : 1,
      transform: phase === 3 ? 'scale(1.1)' : 'scale(1)',
    }}>

      {/* Initial Text */}
      {phase === 0 && (
        <h2 className="animate-pop-in" style={{ fontWeight: 300, letterSpacing: '2px', opacity: 0.9 }}>
          WAIT... GOPI, THIS IS FOR YOU. 🎁
        </h2>
      )}

      {/* Cake Area */}
      {phase >= 1 && (
        <div className="animate-pop-in" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <Cake3D onCut={handleCakeCut} />

          {phase === 1 && (
            <p className="animate-pop-in" style={{
              marginTop: '20px', 
              color: 'var(--text-secondary)',
              letterSpacing: '2px',
              fontSize: '0.9rem',
              animation: 'float 3s infinite'
            }}>
              TAP TO CUT THE CAKE 🎂
            </p>
          )}

        </div>
      )}

      {/* Surprise Content Reveal */}
      {phase === 2 && (
        <div className="animate-pop-in" style={{
          marginTop: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '30px'
        }}>
          
          <div style={{
            fontSize: '1.1rem',
            lineHeight: '1.8',
            color: 'var(--text-primary)',
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            opacity: 0.9
          }}>
            {birthdayConfig.surpriseMessage.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div className="photo-1-container" style={{
            width: 'min(88vw, 280px)',
            height: '350px', /* Portrait orientation adjusted */
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 30px rgba(94, 67, 243, 0.2), 0 0 30px rgba(200, 40, 60, 0.2)', /* Soft shadow + subtle red/blue ambient glow */
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease'
          }}>
            <img 
              src="/assets/images/download.jpg" 
              alt="Spider-Man"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 20%', /* Adjusted to keep upper subject visible in portrait */
                transition: 'transform 0.5s ease'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            />
            {/* Fallback placeholder if image not found */}
            <div style={{ display: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {/* Neutral error state */}
              ⚠️
            </div>
          </div>

          <button 
            className="btn-premium animate-pop-in" 
            onClick={handleNextClick}
            style={{ marginTop: '10px' }}
          >
            OPEN YOUR SURPRISE ✨
          </button>
        </div>
      )}

    </div>
  );
}
