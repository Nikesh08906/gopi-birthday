import React, { useState, useEffect } from 'react';
import { birthdayConfig } from '../config';

export default function Page0Countdown({ onComplete }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [phase, setPhase] = useState(0); 
  // 0 = Initial curiosity text, 1 = FOR GOPI, 2 = Chapter 19 is almost here, 3 = Countdown, 4 = Celebration

  useEffect(() => {
    // Initial Text Sequence
    const timers = [
      setTimeout(() => setPhase(1), 2500),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 7500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase !== 3 && phase !== 4) return;

    let targetTime = new Date(birthdayConfig.birthdayDate).getTime();
    
    // For DEV_PREVIEW, spoof the target time to be 5 seconds from when phase 3 starts
    if (birthdayConfig.DEV_PREVIEW && !window.devTargetTimeSet) {
       window.devTargetTimeSet = Date.now() + 6000;
    }
    if (birthdayConfig.DEV_PREVIEW) {
      targetTime = window.devTargetTimeSet;
    }

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetTime - now;

      if (distance <= 0) {
        clearInterval(interval);
        setIsUnlocked(true);
        setPhase(4); // Celebration phase
        
        // Auto transition after celebration
        setTimeout(() => {
          onComplete();
        }, 6000);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, onComplete]);

  // If user refreshes on production and the time is already past:
  useEffect(() => {
    const targetTime = new Date(birthdayConfig.birthdayDate).getTime();
    if (!birthdayConfig.DEV_PREVIEW && Date.now() >= targetTime) {
      // Just immediately jump to next page
      onComplete();
    }
  }, [onComplete]);

  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      maxWidth: '500px',
      margin: '0 auto',
      textAlign: 'center',
      position: 'relative',
      zIndex: 1
    }}>
      {/* Global Background Layer */}
      <div className="spidy-global-bg" />
      <div className="spidy-global-overlay" />  {/* Background Particles specific to this page */}
      <div className="particle" style={{ width: '4px', height: '4px', top: '20%', left: '30%', animation: 'float 5s infinite' }} />
      <div className="particle" style={{ width: '3px', height: '3px', top: '70%', left: '80%', animation: 'float 7s infinite' }} />
      <div className="particle" style={{ width: '5px', height: '5px', top: '40%', left: '60%', animation: 'float 6s infinite' }} />

      {/* Intro Sequence */}
      {phase === 0 && (
        <h2 className="animate-pop-in" style={{ fontWeight: 300, letterSpacing: '2px', opacity: 0.8 }}>
          Something special is waiting for you...
        </h2>
      )}
      
      {phase === 1 && (
        <h1 className="animate-pop-in" style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', letterSpacing: '8px' }}>
          FOR GOPI
        </h1>
      )}

      {phase === 2 && (
        <h2 className="animate-pop-in" style={{ fontWeight: 300, letterSpacing: '4px', color: 'var(--text-secondary)' }}>
          Chapter 19 is almost here.
        </h2>
      )}

      {/* Live Countdown */}
      {phase === 3 && (
        <div className="animate-pop-in" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', fontFamily: "'Space Grotesk', sans-serif" }}>
          <div style={countdownBlockStyle}>
            <span style={numberStyle}>{pad(timeLeft.days)}</span>
            <span style={labelStyle}>DAYS</span>
          </div>
          <div style={countdownBlockStyle}>
            <span style={numberStyle}>{pad(timeLeft.hours)}</span>
            <span style={labelStyle}>HOURS</span>
          </div>
          <div style={countdownBlockStyle}>
            <span style={numberStyle}>{pad(timeLeft.minutes)}</span>
            <span style={labelStyle}>MINUTES</span>
          </div>
          <div style={countdownBlockStyle}>
            <div style={numberStyle}>{pad(timeLeft.seconds)}</div>
            <div style={labelStyle}>SECONDS</div>
          </div>
          
          {/* Tasteful Floating Emojis */}
          <div className="floating-particle" style={{ top: '-40px', left: '-20px', fontSize: '1.5rem' }}>✨</div>
          <div className="floating-particle" style={{ bottom: '-30px', right: '-20px', fontSize: '1.2rem', animationDelay: '1s' }}>🌟</div>
          <div className="floating-particle" style={{ top: '50%', left: '-60px', fontSize: '1.5rem', animationDelay: '2s' }}>🎈</div>
          <div className="floating-particle" style={{ top: '10%', right: '-40px', fontSize: '1rem', animationDelay: '0.5s' }}>💫</div>
        </div>
      )}

      {/* Celebration */}
      {phase === 4 && (
        <>
          <div className="animate-pop-in animate-pulse-bass" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10, position: 'relative' }}>
            <h3 style={{ fontSize: '1.5rem', letterSpacing: '5px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              THE WAIT IS OVER.
            </h3>
            <h1 style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)', fontWeight: 800, color: '#fff', textShadow: '0 0 40px var(--accent-glow), 0 0 20px #fff' }}>
              🎉 GOPI IS 19!
            </h1>
          </div>
          
          {/* Elegant Celebration Particles */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="celebration-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  fontSize: `${Math.random() * 1.5 + 1}rem`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${Math.random() * 2 + 2}s`,
                  opacity: 0.8
                }}
              >
                {['✨', '🌟', '💫', '🎈'][Math.floor(Math.random() * 4)]}
              </div>
            ))}
          </div>
        </>
      )}

    </div>
  );
}

const countdownBlockStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  background: 'rgba(255,255,255,0.03)',
  padding: 'clamp(10px, 3vw, 20px)',
  borderRadius: '12px',
  border: '1px solid rgba(255,255,255,0.05)',
  minWidth: 'clamp(80px, 20vw, 100px)'
};

const numberStyle = {
  fontSize: '3.5rem',
  fontWeight: 600,
  color: 'var(--text-primary)',
  marginBottom: '5px'
};

const labelStyle = {
  fontSize: '0.8rem',
  letterSpacing: '2px',
  color: 'var(--text-secondary)',
  fontWeight: 300
};
