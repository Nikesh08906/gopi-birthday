import React, { useState } from 'react';
import { birthdayConfig } from '../config';

export default function Page1SignIn({ onNext }) {
  const [username, setUsername] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Case-sensitive validation as requested
    if (username === birthdayConfig.username && secretKey === birthdayConfig.secretKey) {
      setErrorMsg('');
      setIsSuccess(true);
      
      // Cinematic reveal transition
      setTimeout(() => {
        onNext();
      }, 1500); // give time for the success animation before switching pages
    } else {
      setErrorMsg("Not quite, birthday boy. Try again.");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500); // match animation duration
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: 'min(90%, 400px)',
      margin: '0 auto',
      transition: 'opacity 1s, filter 1s',
      opacity: isSuccess ? 0 : 1,
      filter: isSuccess ? 'blur(10px) brightness(1.5)' : 'none', // Cinematic reveal fade
      position: 'relative',
      zIndex: 1
    }}>

      {/* Global Background Layer */}
      <div className="spidy-global-bg" />
      <div className="spidy-global-overlay" />
      
      <h1 style={{
        fontSize: 'clamp(1.5rem, 6vw, 2rem)',
        letterSpacing: '6px',
        fontWeight: 600,
        marginBottom: '50px',
        textAlign: 'center'
      }}>
        HAPPY BIRTHDAY GOPI
      </h1>

      <form 
        onSubmit={handleSubmit}
        className={isShaking ? 'animate-shake' : ''}
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '25px'
        }}
      >
        
        {/* Field 1 */}
        <div style={inputGroupStyle}>
          <label style={labelStyle}>BIRTHDAY BOY</label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="custom-input"
            spellCheck="false"
          />
        </div>

        {/* Field 2 */}
        <div style={inputGroupStyle}>
          <label style={labelStyle}>SECRET KEY</label>
          <input 
            type="password" 
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            className="custom-input"
          />
        </div>

        {/* Error message */}
        <div style={{ minHeight: '20px', textAlign: 'center' }}>
          {errorMsg && (
            <span className="animate-pop-in" style={{ color: 'var(--error)', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {errorMsg}
            </span>
          )}
        </div>

        {/* Button */}
        <button 
          type="submit" 
          className="btn-premium" 
          style={{ marginTop: '10px' }}
          disabled={isSuccess}
        >
          {isSuccess ? 'UNLOCKING...' : <>ENTER THE SURPRISE <span className="arrow">→</span></>}
        </button>

      </form>
    </div>
  );
}

const inputGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px'
};

const labelStyle = {
  fontSize: '0.75rem',
  letterSpacing: '3px',
  color: 'var(--text-secondary)',
  paddingLeft: '5px'
};

