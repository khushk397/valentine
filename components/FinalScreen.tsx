
import React from 'react';

interface FinalScreenProps {
  onBack: () => void;
}

const FinalScreen: React.FC<FinalScreenProps> = ({ onBack }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-8 flex items-center justify-center gap-2">
        You are my forever 🧿❤️!
      </h2>

      <div className="relative aspect-[9/16] max-w-[280px] mx-auto rounded-2xl overflow-hidden shadow-2xl bg-pink-100 mb-8 border-4 border-white">
        {/* Placeholder for video / romantic reel */}
        <img 
          src="https://picsum.photos/400/800?random=10" 
          alt="Our favorite moment" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/50 backdrop-blur-sm p-4 rounded-full">
            <i className="fas fa-play text-red-500 text-4xl"></i>
          </div>
        </div>
        <div className="absolute bottom-4 left-0 right-0 px-4 text-white text-sm font-bold drop-shadow-md">
          Happy Valentine's Day!
        </div>
      </div>

      <div className="max-w-md mx-auto mb-8">
        <p className="text-gray-700 italic mb-4">"I love you more than words can say. ❤️"</p>
        <p className="text-gray-600 text-sm leading-relaxed">
          No matter where life takes us, my heart will always choose you. Thank you for being my peace, my smile, my love. This Valentine's Day and every day after, I'm grateful to call you mine.
        </p>
      </div>

      <button
        onClick={onBack}
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full flex items-center gap-2 mx-auto transition-all active:scale-95 shadow-md"
      >
        <i className="fas fa-arrow-left text-xs"></i> BACK
      </button>
    </div>
  );
};

export default FinalScreen;
