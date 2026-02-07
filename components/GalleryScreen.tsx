
import React from 'react';
import { MEMORIES } from '../constants';

interface GalleryScreenProps {
  onBack: () => void;
}

const GalleryScreen: React.FC<GalleryScreenProps> = ({ onBack }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-8 flex items-center justify-center gap-2">
        Look at this cutie <span className="text-2xl">😭</span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {MEMORIES.map((memory) => (
          <div key={memory.id} className={`polaroid ${memory.rotate} hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer`}>
            <div className="aspect-[4/5] overflow-hidden bg-gray-100">
              <img src={memory.imageUrl} alt={memory.caption} className="w-full h-full object-cover" />
            </div>
            <p className="mt-2 cursive text-lg text-gray-700">{memory.caption}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onBack}
        className="mt-12 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full flex items-center gap-2 mx-auto transition-all active:scale-95 shadow-md"
      >
        <i className="fas fa-arrow-left text-xs"></i> BACK
      </button>
    </div>
  );
};

export default GalleryScreen;
