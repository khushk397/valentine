
import React, { useState, useEffect } from 'react';
import { Screen } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import CelebrationScreen from './components/CelebrationScreen';
import GiftSelectionScreen from './components/GiftSelectionScreen';
import QuizScreen from './components/QuizScreen';
import LetterScreen from './components/LetterScreen';
import GalleryScreen from './components/GalleryScreen';
import FinalScreen from './components/FinalScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.WELCOME);
  const [confetti, setConfetti] = useState<boolean>(false);

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (currentScreen === Screen.CELEBRATION) {
      setConfetti(true);
      const timer = setTimeout(() => setConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 opacity-20 animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 30 + 10}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          >
            <i className="fas fa-heart"></i>
          </div>
        ))}
      </div>

      <div className="w-full max-w-2xl z-10">
        {currentScreen === Screen.WELCOME && <WelcomeScreen onYes={() => navigateTo(Screen.CELEBRATION)} />}
        {currentScreen === Screen.CELEBRATION && <CelebrationScreen onNext={() => navigateTo(Screen.GIFT_SELECTION)} />}
        {currentScreen === Screen.GIFT_SELECTION && (
          <GiftSelectionScreen 
            onSelectGift={(id) => {
              if (id === 1) navigateTo(Screen.QUIZ);
              if (id === 2) navigateTo(Screen.LETTER);
              if (id === 3) navigateTo(Screen.GALLERY);
            }} 
            onFinal={() => navigateTo(Screen.FINAL)}
          />
        )}
        {currentScreen === Screen.QUIZ && <QuizScreen onBack={() => navigateTo(Screen.GIFT_SELECTION)} />}
        {currentScreen === Screen.LETTER && <LetterScreen onBack={() => navigateTo(Screen.GIFT_SELECTION)} />}
        {currentScreen === Screen.GALLERY && <GalleryScreen onBack={() => navigateTo(Screen.GIFT_SELECTION)} />}
        {currentScreen === Screen.FINAL && <FinalScreen onBack={() => navigateTo(Screen.GIFT_SELECTION)} />}
      </div>
      
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="text-4xl text-pink-500 animate-bounce">💖 🎉 💖 🎉</div>
        </div>
      )}
    </div>
  );
};

export default App;
