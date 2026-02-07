
import React from 'react';

interface GiftSelectionScreenProps {
  onSelectGift: (id: number) => void;
  onFinal: () => void;
}

const GiftSelectionScreen: React.FC<GiftSelectionScreenProps> = ({ onSelectGift, onFinal }) => {
  const gifts = [
    { id: 1, title: "Gift 1", icon: "fas fa-puzzle-piece", color: "bg-pink-400", sub: "A little challenge" },
    { id: 2, title: "Gift 2", icon: "fas fa-envelope-open-text", color: "bg-red-400", sub: "From my heart" },
    { id: 3, title: "Gift 3", icon: "fas fa-images", color: "bg-purple-400", sub: "Our memories" },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-10">Something for You 💝</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {gifts.map((gift) => (
          <button
            key={gift.id}
            onClick={() => onSelectGift(gift.id)}
            className="group relative bg-white border-2 border-pink-100 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:border-pink-300 transition-all duration-300 flex flex-col items-center gap-4 overflow-hidden"
          >
            <div className={`w-16 h-16 ${gift.color} text-white rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
              <i className={gift.icon}></i>
            </div>
            <div>
              <h3 className="font-bold text-gray-800">{gift.title}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{gift.sub}</p>
            </div>
            <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <i className="fas fa-heart text-pink-200"></i>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={onFinal}
        className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 px-8 rounded-full shadow-md transition-all duration-200 uppercase tracking-widest"
      >
        Finally... ✨
      </button>
    </div>
  );
};

export default GiftSelectionScreen;
