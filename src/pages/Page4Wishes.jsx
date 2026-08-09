import React, { useState, useEffect, useRef } from 'react';
import { birthdayConfig } from '../config';

export default function Page4Wishes() {
  const [phase, setPhase] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [key, setKey] = useState(0); // Used to force replay
  const containerRef = useRef(null);
  const audioRef = useRef(null);

  // Background Music Setup — Vama Vama Idhayam Murali
  useEffect(() => {
    // Always create a fresh audio instance when entering Page 4
    const audio = new Audio(birthdayConfig.birthdaySong);
    audio.loop = true;
    audio.volume = 0.7;
    // iOS Safari specific audio attributes
    audio.playsInline = true;
    audio.preload = "auto";
    audioRef.current = audio;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked — retry on first user interaction
        const retryPlay = () => {
          audio.play().catch(() => {});
          document.removeEventListener('click', retryPlay);
          document.removeEventListener('keydown', retryPlay);
          document.removeEventListener('touchstart', retryPlay);
        };
        document.addEventListener('click', retryPlay, { once: true });
        document.addEventListener('keydown', retryPlay, { once: true });
        document.addEventListener('touchstart', retryPlay, { once: true });
      });
    }

    // Cleanup: stop and destroy audio when leaving Page 4
    return () => {
      audio.pause();
      audio.src = ''; // Release the audio resource
      audioRef.current = null;
    };
  }, []); // Runs once on mount, cleans up on unmount

  // Cinematic sequence timings
  useEffect(() => {
    const sequence = [
      setTimeout(() => setPhase(1), 500),   // 500ms: Image fades in
      setTimeout(() => setPhase(2), 1200),  // 1200ms: Image cinematic movement
      setTimeout(() => setPhase(3), 1800),  // 1800ms: "ONE LAST THING..."
      setTimeout(() => setPhase(4), 2400),  // 2400ms: "HAPPY 19TH BIRTHDAY"
      setTimeout(() => setPhase(5), 3200),  // 3200ms: Particles
      setTimeout(() => setPhase(6), 4000),  // 4000ms: Message
      setTimeout(() => setPhase(7), 8000),  // 8000ms: Bottom chapter text
      setTimeout(() => setPhase(8), 9000),  // 9000ms: Celebration trigger
    ];
    return () => sequence.forEach(clearTimeout);
  }, [key]);

  // Parallax effect
  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return; // Disable on mobile
    if (!containerRef.current) return;
    
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Calculate relative mouse position (-1 to 1)
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    
    setMousePos({ x, y });
  };

  const parallaxBg = {
    transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px) scale(1.05)`,
  };

  return (
    <div 
      key={key} 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        width: '100%',
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px 20px',
        overflow: 'hidden', // Contain parallax
        textAlign: 'center'
      }}
    >
      
      {/* Background Image & Cinematic Overlays */}
      <img 
        src="/assets/images/img-2221.jpeg" 
        alt="Gopi"
        className="cinematic-bg"
        style={{
          ...parallaxBg,
          opacity: phase >= 1 ? 1 : 0,
          transition: phase >= 2 ? 'transform 0.1s linear' : 'opacity 2s ease-in-out',
        }}
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
      
      {/* Fallback Placeholder removed to rely purely on CSS bg if it fails */}

      <div className="cinematic-overlay" />

      {/* Floating Particles (Decorations) */}
      {phase >= 5 && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
          <div className="floating-particle animate-pop-in" style={{ top: '20%', left: '15%', fontSize: '1.5rem' }}>✨</div>
          <div className="floating-particle animate-pop-in" style={{ top: '10%', right: '20%', fontSize: '1.2rem', animationDelay: '0.5s' }}>✦</div>
          <div className="floating-particle animate-pop-in" style={{ top: '50%', left: '8%', fontSize: '1rem', animationDelay: '1s' }}>🎈</div>
          <div className="floating-particle animate-pop-in" style={{ bottom: '30%', right: '10%', fontSize: '1.5rem', animationDelay: '1.2s' }}>🌟</div>
        </div>
      )}

      {/* Hero Section */}
      <div style={{ 
        position: 'relative', 
        zIndex: 1, 
        marginTop: '20px',
        marginBottom: '60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px'
      }}>
        <h2 
          className="animate-pop-in"
          style={{ 
            fontSize: '1rem', 
            letterSpacing: '6px', 
            color: 'var(--text-secondary)',
            fontWeight: 300,
            opacity: phase >= 3 ? 1 : 0,
            transition: 'opacity 1s'
          }}
        >
          ✨ ONE LAST THING, GOPI... ✨
        </h2>
        
        <h1 
          className="animate-pop-in"
          style={{ 
            fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
            letterSpacing: '3px', 
            fontWeight: 600,
            opacity: phase >= 4 ? 1 : 0,
            transition: 'opacity 1.5s'
          }}
        >
          HAPPY 19TH BIRTHDAY <span style={{ display: 'inline-block' }}>❤️</span>
        </h1>
      </div>

      {/* Glass Panel Message */}
      <div 
        className="glass-panel"
        style={{
          position: 'relative',
          zIndex: 1,
          opacity: phase >= 6 ? 1 : 0,
          transform: phase >= 6 ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 1.5s, transform 1.5s',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1rem, 4vw, 1.15rem)',
          lineHeight: '1.6',
          color: 'var(--text-primary)',
          textShadow: '0 2px 10px rgba(0,0,0,0.5)'
        }}
      >
        <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', fontSize: '1.5rem' }}>
          🎂
        </div>

        {birthdayConfig.finalMessage.map((line, i) => (
          <p key={i} className="animate-pop-in" style={{ animationDelay: `${i * 0.4}s`, animationFillMode: 'both' }}>
            {line}
          </p>
        ))}

        <div className="animate-pop-in" style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic', animationDelay: '4.5s', animationFillMode: 'both', fontFamily: "'Inter', sans-serif" }}>
          🫶 Made with memories, laughter & a little madness. <br/>
          19 years down... ∞ memories to go.
        </div>
      </div>

      {/* Bottom Section */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        marginTop: '120px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        opacity: phase >= 7 ? 1 : 0,
        transition: 'opacity 2s'
      }}>
        <h2 style={{ fontSize: 'clamp(1rem, 4vw, 1.2rem)', letterSpacing: '8px', color: 'var(--text-secondary)', fontWeight: 300 }}>
          CHAPTER 19
        </h2>
        <h1 style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', letterSpacing: '5px', fontWeight: 600, textAlign: 'center' }}>
          JUST BEGINS.
        </h1>
        <p style={{ color: 'var(--text-secondary)', letterSpacing: '1px', marginTop: '10px', textAlign: 'center' }}>
          Here's to the memories we haven't made yet. ✨
        </p>
        <p style={{ color: 'var(--accent)', textShadow: '0 0 15px var(--accent-glow)', fontSize: '1.2rem', marginTop: '20px', letterSpacing: '2px' }}>
          HAPPY BIRTHDAY, GOPI ❤️
        </p>

      </div>

      {/* Final Celebration Emojis */}
      {phase >= 8 && (
        <div style={{ position: 'fixed', top: '-50px', left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 50 }}>
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="celebration-particle"
              style={{
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 1.5 + 1}rem`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 2 + 3}s`
              }}
            >
              {['🎉', '✨', '❤️', '🫶', '🥳'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
