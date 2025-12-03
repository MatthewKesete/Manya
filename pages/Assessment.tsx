import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { MOCK_QUESTIONS } from '../constants';
import { Trophy, Play, Check, ArrowRight } from 'lucide-react';

// Sub-components defined here for simplicity within the single file constraint for "Assessment" flow
const AssessmentIntro = ({ onStart, name }: { onStart: () => void, name: string }) => (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-[32px] p-8 shadow-xl w-full max-w-sm text-center">
            <div className="flex justify-center mb-6">
                <div className="relative">
                     <Trophy size={64} className="text-orange-500" />
                     <div className="absolute -bottom-2 -right-2 bg-purple-600 rounded-full p-1">
                        <Play size={16} className="text-white" fill="white" />
                     </div>
                </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {name}!</h2>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                Let's begin your adventure with a quick 5-question challenge to craft your personal learning map.
            </p>
            <div className="space-y-4">
                <Button fullWidth variant="secondary" onClick={onStart}>Start Challenge!</Button>
                <button onClick={onStart} className="text-gray-400 text-sm font-medium">Skip for now</button>
            </div>
        </div>
    </div>
);

const QuizInterface = ({ 
    question, 
    current, 
    total, 
    onAnswer 
}: { 
    question: any, 
    current: number, 
    total: number, 
    onAnswer: (ans: string) => void 
}) => {
    const progress = (current / total) * 100;
    return (
        <div className="min-h-screen bg-app-bg flex flex-col p-6">
            <div className="flex justify-between items-center mb-2 text-sm font-bold text-gray-500">
                <span>Question {current} of {total}</span>
                <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full mb-8">
                <div 
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full transition-all duration-500" 
                    style={{ width: `${progress}%` }} 
                ></div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm flex-1 mb-6 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{question.text}</h2>
                <div className="space-y-3">
                    {question.options.map((opt: string) => (
                        <button
                            key={opt}
                            onClick={() => onAnswer(opt)}
                            className="w-full py-4 px-6 rounded-2xl border-2 border-gray-100 bg-gray-50 text-lg font-bold text-gray-700 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-700 transition-all active:scale-95"
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

const AssessmentResult = ({ score, total, onContinue }: { score: number, total: number, onContinue: () => void }) => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-[32px] p-8 shadow-xl w-full max-w-sm text-center relative overflow-hidden">
            {/* Confetti background effect - purely CSS decoration */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500"></div>

            <div className="flex justify-center mb-6">
                 <Trophy size={80} className="text-yellow-500 drop-shadow-lg" fill="#FCD34D" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Challenge Complete!</h2>
            <p className="text-gray-500 mb-6">You scored {score} out of {total}</p>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-2xl border border-purple-100 mb-8">
                <p className="text-xs text-purple-400 font-bold uppercase tracking-wider mb-1">Your Superpower</p>
                <p className="text-xl font-bold text-purple-700">Mathematics</p>
            </div>

            <div className="mb-8 text-sm text-gray-600">
                Your first adventure awaits in the <span className="font-bold text-green-600">English Grammar Forest</span> inside the Math Kingdom!
            </div>

            <Button fullWidth onClick={onContinue} className="!bg-gradient-to-r !from-green-500 !to-emerald-600 !shadow-green-200">
                Enter the ManyaVerse! <ArrowRight size={18} />
            </Button>
        </div>
    </div>
);

export const Assessment = () => {
  const navigate = useNavigate();
  const { user, completeOnboarding } = useApp();
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleStart = () => setStep('quiz');

  const handleAnswer = (answer: string) => {
    const currentQ = MOCK_QUESTIONS[currentQuestionIndex];
    if (answer === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }

    if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('result');
    }
  };

  const handleContinue = () => {
    completeOnboarding();
    navigate('/world-map');
  };

  if (step === 'intro') return <AssessmentIntro onStart={handleStart} name={user?.name || 'Learner'} />;
  if (step === 'quiz') return <QuizInterface question={MOCK_QUESTIONS[currentQuestionIndex]} current={currentQuestionIndex + 1} total={MOCK_QUESTIONS.length} onAnswer={handleAnswer} />;
  return <AssessmentResult score={score} total={MOCK_QUESTIONS.length} onContinue={handleContinue} />;
};