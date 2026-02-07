
import React from 'react';

interface LetterScreenProps {
  onBack: () => void;
}

const LetterScreen: React.FC<LetterScreenProps> = ({ onBack }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-8 flex items-center justify-center gap-2">
        A Letter For You <span className="text-2xl">🥺</span>
      </h2>

      <div className="bg-[#fffcf0] border-2 border-[#e6dcc5] p-6 md:p-10 rounded-sm shadow-inner text-left relative overflow-hidden">
        {/* Paper texture lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px)', backgroundSize: '100% 2rem' }}></div>
        
        <div className="relative z-10 cursive text-xl md:text-2xl text-gray-800 leading-relaxed">
          <p className="mb-4">My Baby,</p>
          <p className="mb-4">
            Thank you for being my person. I want to hold your hand through every season of life. You are my home, you are my everything, and I love you so so much. 
          </p>
          <p className="mb-4">
            Be the same as you are and no sorry for irritating you. No one can replace you from my heart, u r always be my no. 1 .
          </p>
          <p className="mt-8">Forever yours, ❤️</p>
        </div>
      </div>

      <button
        onClick={onBack}
        className="mt-10 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full flex items-center gap-2 mx-auto transition-all active:scale-95 shadow-md"
      >
        <i className="fas fa-arrow-left text-xs"></i> BACK
      </button>
    </div>
  );
};

export default LetterScreen;
