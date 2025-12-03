import React, { useState } from 'react';
import { LEADERBOARD_DATA } from '../constants';

export const Leaderboard = () => {
  const [filter, setFilter] = useState<'global' | 'class'>('global');
  
  const topThree = LEADERBOARD_DATA.slice(0, 3);
  const rest = LEADERBOARD_DATA.slice(3);

  return (
    <div className="min-h-screen bg-app-bg pb-24 pt-20 px-4">
      <div className="max-w-md mx-auto">
        
        <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Leaderboard</h1>
            <p className="text-gray-500 text-xs">Weekly rankings</p>
        </div>

        {/* Podium */}
        <div className="bg-white rounded-[32px] p-6 shadow-sm mb-6 relative">
            <div className="flex items-end justify-center gap-4 h-48">
                {/* Rank 2 */}
                <div className="flex flex-col items-center w-1/3">
                    <div className="text-2xl mb-2">🥈</div>
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-3xl border-2 border-gray-300 mb-2">
                        {topThree[1].avatarChar}
                    </div>
                    <div className="bg-gray-300 w-full h-24 rounded-t-xl flex flex-col items-center justify-center text-white p-2 shadow-inner">
                         <span className="font-bold text-sm text-gray-800">{topThree[1].name}</span>
                         <span className="text-xs text-gray-600">{topThree[1].xp}</span>
                    </div>
                </div>

                {/* Rank 1 */}
                <div className="flex flex-col items-center w-1/3 z-10">
                    <div className="text-4xl mb-2 absolute top-6">👑</div>
                    <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center text-4xl border-4 border-yellow-400 mb-2 mt-8">
                        {topThree[0].avatarChar}
                    </div>
                    <div className="bg-yellow-400 w-full h-32 rounded-t-xl flex flex-col items-center justify-center text-white p-2 shadow-lg">
                         <span className="font-bold text-sm">{topThree[0].name}</span>
                         <span className="text-xs opacity-90">{topThree[0].xp} XP</span>
                    </div>
                </div>

                {/* Rank 3 */}
                <div className="flex flex-col items-center w-1/3">
                    <div className="text-2xl mb-2">🥉</div>
                    <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl border-2 border-orange-300 mb-2">
                        {topThree[2].avatarChar}
                    </div>
                    <div className="bg-orange-700 w-full h-20 rounded-t-xl flex flex-col items-center justify-center text-white p-2 shadow-inner">
                         <span className="font-bold text-sm">{topThree[2].name}</span>
                         <span className="text-xs opacity-80">{topThree[2].xp}</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-gray-200 p-1 rounded-xl flex mb-4">
            <button 
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${filter === 'global' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500'}`}
                onClick={() => setFilter('global')}
            >
                Global
            </button>
            <button 
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${filter === 'class' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500'}`}
                onClick={() => setFilter('class')}
            >
                My Class
            </button>
        </div>

        {/* List */}
        <div className="space-y-3">
            {rest.map((entry, idx) => (
                <div 
                    key={entry.name} 
                    className={`
                        flex items-center p-4 rounded-2xl shadow-sm
                        ${entry.isUser ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white' : 'bg-white text-gray-800'}
                    `}
                >
                    <span className={`font-bold w-8 ${entry.isUser ? 'text-white' : 'text-gray-400'}`}>#{entry.rank}</span>
                    
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl mr-3">
                        {entry.avatarChar}
                    </div>
                    
                    <div className="flex-1">
                        <p className="font-bold text-sm">{entry.name} {entry.isUser && <span className="bg-white/20 text-[10px] px-1 rounded ml-1">You</span>}</p>
                    </div>
                    
                    <div className="font-bold text-sm">
                        {entry.xp.toLocaleString()} <span className="text-xs opacity-70">XP</span>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};