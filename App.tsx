import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Splash } from './pages/Splash';
import { Login } from './pages/Login';
import { AvatarCreator } from './pages/AvatarCreator';
import { Assessment } from './pages/Assessment';
import { WorldMap } from './pages/WorldMap';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { QuestView } from './pages/QuestView';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';

// Wrapper for Authenticated routes that displays navigation
const AppLayout = () => {
  const { isAuthenticated, isOnboarded } = useApp();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="bg-app-bg min-h-screen font-sans text-gray-900">
      <TopBar />
      <div className="mx-auto max-w-3xl shadow-2xl min-h-screen bg-white relative">
         <Outlet />
      </div>
      {isOnboarded && <BottomNav />}
    </div>
  );
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      
      <Route element={<AppLayout />}>
        <Route path="/avatar" element={<AvatarCreator />} />
        <Route path="/assessment-intro" element={<Assessment />} />
        
        {/* Main App Routes */}
        <Route path="/world-map" element={<WorldMap />} />
        <Route path="/quest" element={<QuestView />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}
