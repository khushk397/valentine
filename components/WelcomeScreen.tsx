
import React, { useState } from 'react';
import { STICKERS } from '../constants';

interface WelcomeScreenProps {
  onYes: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onYes }) => {
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [currentSticker, setCurrentSticker] = useState(STICKERS.PLEADING);
  const [title, setTitle] = useState("Will you be my Valentine? 🥺");

  const phrases = [
    "Are you sure? 🤨",
    "Think again... 😭",
    "Really really sure? 🥺",
    "Don't do this to me! 💔",
    "I'm gonna cry... 😢",
    "You're breaking my heart! ❤️‍🩹",
    "SAY YES PLS! 😤",
  ];

  const handleNoClick = () => {
    setNoCount(noCount + 1);
    setYesScale(yesScale + 0.5);
    
    // Cycle through phrases and stickers
    if (noCount < phrases.length) {
      setTitle(phrases[noCount]);
    } else {
      setTitle("YOU HAVE NO CHOICE! 😈");
    }

    if (noCount === 0) setCurrentSticker(STICKERS.ANGRY);
    if (noCount === 1) setCurrentSticker(STICKERS.CRYING);
    if (noCount >= 2) setCurrentSticker(STICKERS.CAT_MIC);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center flex flex-col items-center">
      <div className="w-48 h-48 mb-6 overflow-hidden rounded-2xl flex items-center justify-center bg-pink-50">
        <img src={currentSticker} alt="Reaction" className="max-w-full max-h-full object-contain" />
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">{title}</h1>
      <p className="text-gray-600 mb-10 max-w-md">
        Life is an incredible journey, and I want to spend every single second of it with you.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 w-full">
        <button
          onClick={onYes}
          style={{ transform: `scale(${yesScale})` }}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transition-all duration-200 active:scale-95 z-20"
        >
          YES
        </button>
        
        {noCount < 10 && (
          <button
            onClick={handleNoClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full shadow-md transition-all duration-200"
          >
            NO
          </button>
        )}
      </div>
    </div>
  );
};

export default WelcomeScreen;
