import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && contact) {
      login(name, contact);
      navigate('/avatar');
    }
  };

  return (
    <div className="min-h-screen bg-app-bg flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-6 rounded-3xl shadow-xl">
        <div className="flex justify-center mb-6">
             <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center text-4xl">
                🐙
            </div>
        </div>
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">Welcome to ManyaVerse</h1>
        <p className="text-center text-gray-500 mb-8">Begin your learning adventure</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Parent's WhatsApp Number</label>
            <input
              type="tel"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="+256 XXX XXX XXX"
              required
            />
          </div>

          <div className="pt-4">
            <Button type="submit" fullWidth>Create Account</Button>
          </div>
        </form>

        <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">Already have an account? <span className="text-purple-600 font-bold cursor-pointer">Sign in</span></p>
        </div>
      </div>
    </div>
  );
};