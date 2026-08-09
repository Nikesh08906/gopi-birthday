import { useEffect, useState } from 'react';
import '../index.css';

export default function TransitionWrapper({ isActive, children }) {
  const [render, setRender] = useState(isActive);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      setRender(true);
      // Wait for mount before adding active class for transition
      const timer1 = setTimeout(() => setVisible(true), 50);
      return () => clearTimeout(timer1);
    } else {
      setVisible(false);
      // Wait for CSS transition to finish before unmounting
      const timer2 = setTimeout(() => setRender(false), 800);
      return () => clearTimeout(timer2);
    }
  }, [isActive]);

  if (!render) return null;

  return (
    <div className={`page-container ${visible ? 'active' : 'exit'}`}>
      {children}
    </div>
  );
}
