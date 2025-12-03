import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export const Splash = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex flex-col items-center justify-center text-white">
        <div className="animate-bounce bg-white/20 p-6 rounded-3xl backdrop-blur-sm mb-6">
             <div className="text-6xl">🐙</div>
        </div>
        <h1 className="text-4xl font-bold mb-2 tracking-tight">ManyaVerse</h1>
        <p className="text-purple-100">Your Learning Adventure Awaits</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-600 to-blue-500 flex flex-col items-center justify-between p-8 relative overflow-hidden text-white">
      
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-40 right-10 w-32 h-32 bg-purple-400/20 rounded-full blur-xl"></div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md">
        <div className="bg-white p-8 rounded-[40px] shadow-2xl flex flex-col items-center w-full animate-fade-in-up">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center text-5xl mb-6 shadow-inner">
                🐙
            </div>
            <div className="absolute -mt-28 ml-16 bg-blue-500 p-2 rounded-xl rotate-12 border-4 border-white">
                <GraduationCap size={24} color="white" />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Welcome to ManyaVerse</h2>
            <p className="text-gray-500 text-center mb-8 text-sm">Begin your learning adventure</p>

            <button 
                onClick={handleStart}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:shadow-xl transition-all active:scale-95 mb-4"
            >
                Get Started
            </button>
            
            <p className="text-gray-400 text-sm">Already have an account? <span className="text-purple-600 font-bold cursor-pointer">Sign in</span></p>
        </div>
      </div>
    </div>
  );
};