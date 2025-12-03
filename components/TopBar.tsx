import React from 'react';
import { useApp } from '../context/AppContext';
import { Flame, Diamond, User } from 'lucide-react';

export const TopBar = () => {
  const { user } = useApp();

  if (!user) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-16">
      <div className="max-w-md mx-auto h-full px-4 flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center overflow-hidden border border-purple-200">
             {/* Simple avatar representation */}
             <span className="text-lg">{user.avatar.companion}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm font-bold">
          <div className="flex items-center gap-1 text-orange-500">
            <Flame size={16} fill="#F97316" />
            <span>{user.stats.streak}</span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-purple-600 text-xs uppercase font-bold">Lvl {user.stats.level}</span>
            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 w-2/3"></div>
            </div>
          </div>

          <div className="flex items-center gap-1 text-yellow-500">
            <Diamond size={16} fill="#EAB308" />
            <span>{user.stats.gems.toLocaleString()}</span>
          </div>
        </div>

      </div>
    </div>
  );
};