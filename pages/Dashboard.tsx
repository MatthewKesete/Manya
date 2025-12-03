import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Target, Zap, Award, BookOpen, TrendingUp, Trophy, Users, BarChart3 } from 'lucide-react';
import { LEADERBOARD_DATA } from '../constants';

export const Dashboard = () => {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'leaderboard'>('overview');
  const [filter, setFilter] = useState<'global' | 'class'>('global');

  const subjects = [
    { name: 'Math Kingdom', progress: 45, color: 'bg-blue-500' },
    { name: 'English Island', progress: 28, color: 'bg-green-500' },
    { name: 'Science Galaxy', progress: 15, color: 'bg-purple-500' },
    { name: 'Social City', progress: 10, color: 'bg-orange-500' },
  ];

  const areasToImprove = [
    { name: 'English Grammar', val: 35, color: 'bg-orange-500' },
    { name: 'Fractions', val: 42, color: 'bg-orange-500' },
    { name: 'Spelling', val: 48, color: 'bg-orange-500' },
  ];

  const topThree = LEADERBOARD_DATA.slice(0, 3);
  const rest = LEADERBOARD_DATA.slice(3);

  return (
    <div className="min-h-screen bg-app-bg pb-24 pt-20 px-4">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Dashboard</h1>
            <p className="text-gray-500 text-xs">Track your learning & rankings</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white p-1 rounded-2xl flex shadow-sm">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'overview' ? 'bg-purple-100 text-purple-700' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <BarChart3 size={18} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'leaderboard' ? 'bg-purple-100 text-purple-700' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Trophy size={18} /> Leaderboard
          </button>
        </div>

        {activeTab === 'overview' ? (
          <div className="space-y-6 animate-fade-in-up">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center border-b-4 border-yellow-100">
                    <Award className="text-yellow-500 mb-2" size={24} />
                    <span className="text-xl font-bold text-gray-800">{user?.stats.level}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Level</span>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center border-b-4 border-orange-100">
                    <Zap className="text-orange-500 mb-2" size={24} />
                    <span className="text-xl font-bold text-gray-800">{user?.stats.streak}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Day Streak</span>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center border-b-4 border-purple-100">
                    <div className="text-purple-500 mb-2 text-xl font-bold">3</div>
                    <span className="text-xs font-bold text-gray-800">Badges</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Earned</span>
                </div>
            </div>

            {/* Exam Mode Card */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl p-6 text-white flex items-center justify-between shadow-lg shadow-purple-200 transition-transform active:scale-95 cursor-pointer">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Target size={18} />
                        <span className="font-bold text-sm">Exam Mode</span>
                    </div>
                    <p className="text-xs text-purple-100 mb-3 w-40">Ready to test your knowledge? Take a timed exam!</p>
                    <button className="bg-white text-purple-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-purple-50">Start Exam →</button>
                </div>
                <div className="text-5xl animate-bounce">🐙</div>
            </div>

            {/* World Progress */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <BookOpen size={18} className="text-blue-500" />
                    <h3 className="font-bold text-gray-800">World Progress</h3>
                 </div>
                 <div className="space-y-4">
                    {subjects.map(sub => (
                        <div key={sub.name}>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="font-bold text-gray-700">{sub.name}</span>
                                <span className="text-gray-400">{sub.progress}%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${sub.color}`} style={{ width: `${sub.progress}%` }}></div>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>

            {/* Areas to Improve */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <TrendingUp size={18} className="text-red-500" />
                    <h3 className="font-bold text-gray-800">Areas to Improve</h3>
                 </div>
                 <div className="space-y-4">
                    {areasToImprove.map(area => (
                         <div key={area.name} className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 font-medium">{area.name}</span>
                            <div className="flex items-center gap-3 w-1/2">
                                <div className="h-1.5 bg-gray-100 flex-1 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${area.color}`} style={{ width: `${area.val}%` }}></div>
                                </div>
                                <span className="text-xs font-bold text-red-400">{area.val}%</span>
                            </div>
                         </div>
                    ))}
                 </div>
            </div>

             {/* My Badges */}
             <div className="bg-white rounded-3xl p-6 shadow-sm">
                 <div className="flex items-center gap-2 mb-4">
                    <Trophy size={18} className="text-yellow-500" />
                    <h3 className="font-bold text-gray-800">My Badges</h3>
                 </div>
                 <div className="grid grid-cols-3 gap-4">
                    <div className="bg-blue-500 rounded-xl p-2 aspect-square flex flex-col items-center justify-center text-white shadow-md">
                        <span className="text-lg font-bold">12</span>
                        <span className="text-[8px] text-center leading-tight">Addition Master</span>
                    </div>
                    <div className="bg-yellow-400 rounded-xl p-2 aspect-square flex flex-col items-center justify-center text-white shadow-md">
                        <span className="text-lg">⚡</span>
                        <span className="text-[8px] text-center leading-tight font-bold text-yellow-900">Quick Learner</span>
                    </div>
                    <div className="bg-orange-500 rounded-xl p-2 aspect-square flex flex-col items-center justify-center text-white shadow-md">
                        <span className="text-lg">🔥</span>
                        <span className="text-[8px] text-center leading-tight">Week Warrior</span>
                    </div>
                 </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in-up">
             {/* Filter Tabs */}
            <div className="bg-gray-100 p-1 rounded-xl flex mb-4">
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

            {/* Podium */}
            <div className="bg-white rounded-[32px] p-6 shadow-sm mb-6 relative pt-10">
                <div className="flex items-end justify-center gap-4 h-48">
                    {/* Rank 2 */}
                    <div className="flex flex-col items-center w-1/3">
                        <div className="text-xl mb-2">🥈</div>
                        <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-2xl border-2 border-gray-300 mb-2 shadow-md">
                            {topThree[1].avatarChar}
                        </div>
                        <div className="bg-gray-300 w-full h-24 rounded-t-xl flex flex-col items-center justify-center text-white p-2 shadow-inner">
                            <span className="font-bold text-sm text-gray-800 truncate w-full text-center">{topThree[1].name}</span>
                            <span className="text-xs text-gray-600">{topThree[1].xp}</span>
                        </div>
                    </div>

                    {/* Rank 1 */}
                    <div className="flex flex-col items-center w-1/3 z-10">
                        <div className="text-3xl mb-2 absolute top-0 animate-bounce">👑</div>
                        <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center text-4xl border-4 border-yellow-400 mb-2 mt-4 shadow-xl">
                            {topThree[0].avatarChar}
                        </div>
                        <div className="bg-yellow-400 w-full h-32 rounded-t-xl flex flex-col items-center justify-center text-white p-2 shadow-lg">
                            <span className="font-bold text-sm truncate w-full text-center">{topThree[0].name}</span>
                            <span className="text-xs opacity-90">{topThree[0].xp} XP</span>
                        </div>
                    </div>

                    {/* Rank 3 */}
                    <div className="flex flex-col items-center w-1/3">
                        <div className="text-xl mb-2">🥉</div>
                        <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center text-2xl border-2 border-orange-300 mb-2 shadow-md">
                            {topThree[2].avatarChar}
                        </div>
                        <div className="bg-orange-600 w-full h-20 rounded-t-xl flex flex-col items-center justify-center text-white p-2 shadow-inner">
                            <span className="font-bold text-sm truncate w-full text-center">{topThree[2].name}</span>
                            <span className="text-xs opacity-80">{topThree[2].xp}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="space-y-3 pb-8">
                {rest.map((entry, idx) => (
                    <div 
                        key={entry.name} 
                        className={`
                            flex items-center p-4 rounded-2xl shadow-sm transition-transform hover:scale-[1.02]
                            ${entry.isUser ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white' : 'bg-white text-gray-800'}
                        `}
                    >
                        <span className={`font-bold w-8 ${entry.isUser ? 'text-white' : 'text-gray-400'}`}>#{entry.rank}</span>
                        
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl mr-3 border border-white/30">
                            {entry.avatarChar}
                        </div>
                        
                        <div className="flex-1">
                            <p className="font-bold text-sm">{entry.name} {entry.isUser && <span className="bg-white/20 text-[10px] px-1 rounded ml-1 border border-white/30">You</span>}</p>
                        </div>
                        
                        <div className="font-bold text-sm">
                            {entry.xp.toLocaleString()} <span className="text-xs opacity-70">XP</span>
                        </div>
                    </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};