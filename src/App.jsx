import React, { useState, useEffect } from 'react';
import './index.css';
import { birthdayConfig } from './config';
import TransitionWrapper from './components/TransitionWrapper';

import Page0Countdown from './pages/Page0Countdown';
import Page1SignIn from './pages/Page1SignIn';
import Page2CakeSurprise from './pages/Page2CakeSurprise';
import Page3Quiz from './pages/Page3Quiz';
import Page4Wishes from './pages/Page4Wishes';

function App() {
  const [currentPage, setCurrentPage] = useState(-1); // -1 = loading

  useEffect(() => {
    // Check Date logic
    const checkDate = () => {
      if (birthdayConfig.DEV_PREVIEW) {
        setCurrentPage(0); // Start at Page 0 to test the whole flow
        return;
      }

      const targetTime = new Date(birthdayConfig.birthdayDate).getTime();
      const now = new Date().getTime();

      if (now >= targetTime) {
        // It's the birthday!
        setCurrentPage(1);
      } else {
        // Still waiting
        setCurrentPage(0);
      }
    };

    checkDate();
  }, []);


  const handleNextPage = () => {
    setCurrentPage(prev => prev + 1);
  };

  if (currentPage === -1) return null; // Initial load

  return (
    <>
      <TransitionWrapper isActive={currentPage === 0}>
        <Page0Countdown onComplete={() => setCurrentPage(1)} />
      </TransitionWrapper>

      <TransitionWrapper isActive={currentPage === 1}>
        <Page1SignIn onNext={handleNextPage} />
      </TransitionWrapper>

      <TransitionWrapper isActive={currentPage === 2}>
        <Page2CakeSurprise onNext={handleNextPage} />
      </TransitionWrapper>

      <TransitionWrapper isActive={currentPage === 3}>
        <Page3Quiz onNext={handleNextPage} />
      </TransitionWrapper>

      <TransitionWrapper isActive={currentPage === 4}>
        <Page4Wishes />
      </TransitionWrapper>


    </>
  );
}

export default App;
