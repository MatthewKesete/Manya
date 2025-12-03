import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BarChart2, User } from 'lucide-react';

export const BottomNav = () => {
  const navItems = [
    { icon: Home, label: 'World Map', path: '/world-map' },
    { icon: BarChart2, label: 'Dashboard', path: '/dashboard' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-t border-gray-200 h-16 pb-1">
      <div className="max-w-3xl mx-auto h-full flex items-center justify-around">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex flex-col items-center justify-center w-16 gap-0.5 transition-all duration-200 active:scale-95
              ${isActive ? 'text-purple-600' : 'text-gray-400 hover:text-gray-600'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-bold">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};