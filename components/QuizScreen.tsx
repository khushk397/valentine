
import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';

interface QuizScreenProps {
  onBack: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onBack }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'error' | null }>({ msg: '', type: null });
  const [isFinished, setIsFinished] = useState(false);

  const question = QUIZ_QUESTIONS[currentIdx];

  const handleOptionClick = (option: string) => {
    if (option === question.correctAnswer) {
      setFeedback({ msg: question.successMessage, type: 'success' });
      
      setTimeout(() => {
        setFeedback({ msg: '', type: null });
        if (currentIdx < QUIZ_QUESTIONS.length - 1) {
          setCurrentIdx(currentIdx + 1);
        } else {
          setIsFinished(true);
        }
      }, 1500);
    } else {
      setFeedback({ msg: question.failureMessage, type: 'error' });
      setTimeout(() => setFeedback({ msg: '', type: null }), 1500);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200 text-center min-h-[400px] flex flex-col justify-between">
      <div>
        <h2 className="text-3xl font-bold text-pink-600 mb-2 flex items-center justify-center gap-2">
          Quiz for you <span className="text-2xl">😉</span>
        </h2>
        
        {!isFinished ? (
          <div className="mt-8 animate-in fade-in duration-500">
            <p className="text-xl text-gray-700 font-medium mb-8">{question.question}</p>
            
            <div className="flex flex-col gap-4">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(option)}
                  className="w-full py-4 px-6 bg-white border-2 border-pink-100 rounded-xl text-gray-800 font-semibold hover:bg-pink-50 hover:border-pink-300 transition-all shadow-sm active:scale-95"
                >
                  {option}
                </button>
              ))}
            </div>

            {feedback.msg && (
              <p className={`mt-6 font-bold ${feedback.type === 'success' ? 'text-green-500' : 'text-red-500'} animate-bounce`}>
                {feedback.msg}
              </p>
            )}
          </div>
        ) : (
          <div className="mt-12 text-center animate-in zoom-in duration-700">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold text-pink-600 mb-4">Yay! You passed the test!</h3>
            <p className="text-gray-600">You really know everything about us. I love you so much! ❤️</p>
          </div>
        )}
      </div>

      <button
        onClick={onBack}
        className="mt-12 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full self-center flex items-center gap-2 transition-all active:scale-95 shadow-md"
      >
        <i className="fas fa-arrow-left text-xs"></i> BACK
      </button>
    </div>
  );
};

export default QuizScreen;
