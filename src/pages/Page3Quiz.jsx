import React, { useState, useEffect } from 'react';

export default function Page3Quiz({ onNext }) {
  const [step, setStep] = useState(1);
  const [wrongModalOpen, setWrongModalOpen] = useState(false);
  const [massEntryPhase, setMassEntryPhase] = useState(0);
  
  // Q2 States
  const [q2ConfirmModal, setQ2ConfirmModal] = useState(false);
  const [q2Result, setQ2Result] = useState(null); // 'YES' or 'NO'
  
  // Final Transition State
  const [outroPhase, setOutroPhase] = useState(0);

  const handleQ1Select = (option) => {
    if (option === 'D') {
      setStep(2);
      // Trigger mass entry animation sequence
      setTimeout(() => setMassEntryPhase(1), 100);
      setTimeout(() => setMassEntryPhase(2), 1500); // Pulse & spotlights
      setTimeout(() => setMassEntryPhase(3), 3500); // "AJ JEFFY"
      setTimeout(() => setMassEntryPhase(4), 5500); // Celebration + Button
    } else {
      setWrongModalOpen(true);
    }
  };

  const handleQ2Select = (option) => {
    if (option === 'A') {
      setQ2ConfirmModal(true);
    } else {
      setQ2Result('NO');
      setStep(4);
    }
  };

  const handleQ2ConfirmYes = () => {
    setQ2ConfirmModal(false);
    setQ2Result('YES');
    setStep(4);
  };

  const handleContinueToOutro = () => {
    setStep(5);
    setTimeout(() => setOutroPhase(1), 500);
    setTimeout(() => setOutroPhase(2), 2500);
    setTimeout(() => setOutroPhase(3), 4500);
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* Global Background Layers */}
      {step === 1 && (
        <>
          <div className="spidy-global-bg" />
          <div className="spidy-global-overlay" />
        </>
      )}
      {step >= 3 && (
        <>
          <div className="q2-global-bg" />
          <div className="spidy-global-overlay" />
        </>
      )}

      {/* STEP 1: Question 1 */}
      {step === 1 && (
        <div className="animate-pop-in" style={{ width: '100%', maxWidth: '600px' }}>
          <h3 style={{ color: 'var(--text-secondary)', letterSpacing: '4px', fontSize: '0.9rem', marginBottom: '10px' }}>
            OKAY GOPI... LET'S SEE HOW WELL YOU KNOW YOURSELF 😏
          </h3>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', marginBottom: '40px', fontWeight: 600 }}>
            Who was your first inspiration? ✨
          </h1>
          
          <div style={optionsGridStyle}>
            <button className="quiz-option" onClick={() => handleQ1Select('A')}>A) Raistar</button>
            <button className="quiz-option" onClick={() => handleQ1Select('B')}>B) White444</button>
            <button className="quiz-option" onClick={() => handleQ1Select('C')}>C) Vincenzo</button>
            <button className="quiz-option" onClick={() => handleQ1Select('D')}>D) None of the above</button>
          </div>
        </div>
      )}

      {/* STEP 2: AJ JEFFY MASS ENTRY */}
      {step === 2 && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: massEntryPhase >= 1 ? '#020202' : 'transparent',
          transition: 'background 1s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          {massEntryPhase >= 2 && <div className="spotlight-overlay" />}
          
          {massEntryPhase >= 1 && (
            <h2 
              className={massEntryPhase === 1 ? 'animate-pop-in' : ''}
              style={{
                fontSize: '1.2rem',
                letterSpacing: '5px',
                color: 'var(--text-secondary)',
                opacity: massEntryPhase >= 1 ? 1 : 0,
                transition: 'opacity 1s',
                marginBottom: '20px'
              }}
            >
              YOU MEAN THE LEGEND...
            </h2>
          )}

          {massEntryPhase >= 3 && (
            <div className="animate-pulse-bass animate-motion-blur" style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: -50, background: 'radial-gradient(circle, rgba(94, 67, 243, 0.4) 0%, transparent 60%)', filter: 'blur(40px)', zIndex: -1 }} />
              <h1 style={{
                fontSize: 'clamp(3rem, 10vw, 7rem)',
                fontWeight: 900,
                color: '#fff',
                textShadow: '0 0 20px rgba(94, 67, 243, 0.8), 0 0 40px rgba(94, 67, 243, 0.5)',
                margin: 0,
                fontStyle: 'italic',
                transform: 'scaleY(1.1)'
              }}>
                AJ JEFFY
              </h1>
            </div>
          )}

          {massEntryPhase >= 4 && (
            <div className="animate-pop-in" style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <button className="btn-premium" onClick={() => setStep(3)}>
                NEXT <span className="arrow">→</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: Question 2 */}
      {step === 3 && (
        <div className="animate-pop-in" style={{ width: '100%', maxWidth: '700px' }}>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', marginBottom: '40px' }}>
            Would you really choose an iPhone 17 Pro Max instead of MJ? 👀
          </h1>
          <div style={{ ...optionsGridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <button className="quiz-option" onClick={() => handleQ2Select('A')}>A) YES</button>
            <button className="quiz-option" onClick={() => handleQ2Select('B')}>B) NO</button>
          </div>
        </div>
      )}

      {/* STEP 4: Question 2 Result */}
      {step === 4 && (
        <div className="animate-pop-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', maxWidth: '600px' }}>
          {q2Result === 'YES' ? (
            <>
              <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', color: 'var(--text-primary)', marginBottom: '10px' }}>CONGRATULATIONS, BUDDY! 🎉</h2>
              <div style={{ fontSize: '2rem', animation: 'float 3s infinite' }}>🎉 ✨ 🥳</div>
            </>
          ) : (
            <>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', letterSpacing: '3px' }}>YOU WON HER HEART! ❤️</h2>
              <h1 style={{ fontSize: 'clamp(1.2rem, 4vw, 2rem)', lineHeight: 1.4, color: 'var(--text-primary)' }}>CONGRATULATIONS, BUDDY!<br/>YOU'LL DEFINITELY GET HER! 🥹❤️</h1>
              <div style={{ fontSize: '2rem', animation: 'float 3s infinite' }}>❤️ 🫶 ✨</div>
            </>
          )}
          
          <button className="btn-premium" style={{ marginTop: '40px' }} onClick={handleContinueToOutro}>
            CONTINUE <span className="arrow">→</span>
          </button>
        </div>
      )}

      {/* STEP 5: Cinematic Outro Transition */}
      {step === 5 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 400,
            opacity: outroPhase >= 1 ? 1 : 0,
            transition: 'opacity 1s',
            marginBottom: '20px'
          }}>
            Okay... enough testing. 😏
          </h2>
          <h1 style={{
            fontSize: 'clamp(1.8rem, 6vw, 2.5rem)',
            fontWeight: 600,
            opacity: outroPhase >= 2 ? 1 : 0,
            transition: 'opacity 1.5s',
            marginBottom: '40px'
          }}>
            Now comes the real part. ❤️
          </h1>
          
          <div style={{ opacity: outroPhase >= 3 ? 1 : 0, transition: 'opacity 1s' }}>
            <button className="btn-premium" onClick={onNext}>
              CONTINUE <span className="arrow">→</span>
            </button>
          </div>
        </div>
      )}

      {/* Wrong Answer Modal */}
      {wrongModalOpen && (
        <div style={modalOverlayStyle}>
          <div className="animate-shake" style={modalContentStyle}>
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>😭</div>
            <h2 style={{ fontSize: 'clamp(1.2rem, 5vw, 1.8rem)', color: 'var(--error)', marginBottom: '15px' }}>THINK BETTER, DUDE</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Are you sure about that? 😂 👀</p>
            <button className="btn-premium" onClick={() => setWrongModalOpen(false)}>TRY AGAIN</button>
          </div>
        </div>
      )}

      {/* Q2 Confirm Modal */}
      {q2ConfirmModal && (
        <div style={modalOverlayStyle}>
          <div className="animate-pop-in" style={modalContentStyle}>
            <div style={{ fontSize: '4rem', marginBottom: '10px', animation: 'float 3s infinite' }}>🥹</div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', marginBottom: '30px' }}>ARE YOU SURE, BRO?</h2>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                className="btn-premium" 
                style={{ background: 'rgba(255,255,255,0.1)', boxShadow: 'none', border: '1px solid rgba(255,255,255,0.2)' }}
                onClick={() => setQ2ConfirmModal(false)}
              >
                WAIT...
              </button>
              <button className="btn-premium" onClick={handleQ2ConfirmYes}>YES, I'M SURE</button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles for quiz buttons to ensure they look premium but different from primary buttons */}
      <style>{`
        .quiz-option {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
          padding: 20px;
          font-size: 1.1rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Inter', sans-serif;
        }
        .quiz-option:hover {
          background: rgba(94, 67, 243, 0.2);
          border-color: rgba(94, 67, 243, 0.5);
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
      `}</style>

    </div>
  );
}

const optionsGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '15px',
  width: '100%',
  maxWidth: '400px',
  margin: '0 auto'
};

const modalOverlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(0,0,0,0.85)',
  backdropFilter: 'blur(8px)',
  zIndex: 100,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px'
};

const modalContentStyle = {
  background: 'var(--bg-secondary)',
  padding: '40px',
  borderRadius: '20px',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
  textAlign: 'center',
  maxWidth: '400px',
  width: '100%'
};
