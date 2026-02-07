
import React from 'react';
import { STICKERS } from '../constants';

interface CelebrationScreenProps {
  onNext: () => void;
}

const CelebrationScreen: React.FC<CelebrationScreenProps> = ({ onNext }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center flex flex-col items-center">
      <div className="w-64 h-64 mb-6 overflow-hidden rounded-3xl flex items-center justify-center bg-pink-50 shadow-inner">
        <img src={STICKERS.LOVE_BEARS} alt="Happy Celebration" className="max-w-full max-h-full object-contain" />
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-6 cursive">
        Happy Valentine Day Baby! 💍
      </h1>
      
      <p className="text-gray-700 text-lg mb-10 italic leading-relaxed">
        "Every second with you is a celebration. You are the spark that makes my world so much brighter!"
      </p>

      <button
        onClick={onNext}
        className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transition-all duration-200 uppercase tracking-widest flex items-center gap-2"
      >
        See My Gifts <i className="fas fa-gift"></i>
      </button>
    </div>
  );
};

export default CelebrationScreen;
