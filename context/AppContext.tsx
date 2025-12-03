import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserProfile, AvatarStyle } from '../types';

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  isAuthenticated: boolean;
  login: (name: string, contact: string) => void;
  updateAvatar: (avatar: UserProfile['avatar']) => void;
  completeOnboarding: () => void;
  isOnboarded: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUserState] = useState<UserProfile | null>(null);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const login = (name: string, contact: string) => {
    setUserState({
      name,
      parentContact: contact,
      avatar: {
        skinTone: '#FCD3B3',
        hairStyle: 'Short',
        outfit: AvatarStyle.CASUAL,
        companion: '🦁'
      },
      stats: {
        level: 1,
        streak: 0,
        xp: 0,
        gems: 0,
        completedNodes: []
      }
    });
  };

  const updateAvatar = (avatar: UserProfile['avatar']) => {
    if (user) {
      setUserState({ ...user, avatar });
    }
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
    if (user) {
      setUserState({
        ...user,
        stats: { 
          ...user.stats, 
          level: 5, 
          streak: 16, 
          xp: 320, 
          gems: 1250,
          completedNodes: user.stats.completedNodes || []
        }
      });
    }
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      setUser: setUserState, 
      isAuthenticated: !!user, 
      login, 
      updateAvatar,
      completeOnboarding,
      isOnboarded
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};