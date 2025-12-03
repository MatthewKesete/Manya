import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { AvatarStyle } from '../types';
import { ArrowLeft } from 'lucide-react';

export const AvatarCreator = () => {
  const navigate = useNavigate();
  const { user, updateAvatar } = useApp();
  
  const [skinTone, setSkinTone] = useState(user?.avatar.skinTone || '#FCD3B3');
  const [hairStyle, setHairStyle] = useState(user?.avatar.hairStyle || 'Short');
  const [outfit, setOutfit] = useState(user?.avatar.outfit || AvatarStyle.CASUAL);
  const [companion, setCompanion] = useState(user?.avatar.companion || '🦁');

  const skinTones = ['#FFE0BD', '#FCD3B3', '#D29E72', '#9F6E46', '#4B301B'];
  const hairStyles = ['Short', 'Long', 'Curly', 'Braids', 'Afro'];
  const outfits = Object.values(AvatarStyle);
  const companions = ['🦁', '🐘', '🦒', '🦜', '🦋'];

  const handleContinue = () => {
    updateAvatar({ skinTone, hairStyle, outfit, companion });
    navigate('/assessment-intro');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center">
         <button className="p-2 rounded-full bg-gray-100"><ArrowLeft size={20} /></button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        <div className="px-6">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">Create Your Avatar!</h1>
            <p className="text-center text-gray-500 mb-8">Customize your learning companion</p>

            {/* Avatar Preview */}
            <div className="flex justify-center mb-8">
                <div className="w-48 h-48 rounded-full bg-gradient-to-b from-purple-50 to-purple-100 flex items-center justify-center relative border-4 border-white shadow-lg">
                    <div 
                        className="w-32 h-32 rounded-full relative" 
                        style={{ backgroundColor: skinTone }}
                    >
                        {/* Simple Face */}
                        <div className="absolute top-10 left-6 w-3 h-3 bg-black rounded-full"></div>
                        <div className="absolute top-10 right-6 w-3 h-3 bg-black rounded-full"></div>
                        <div className="absolute top-20 left-10 w-12 h-4 border-b-4 border-black/50 rounded-full"></div>
                        
                        {/* Hair Indicator */}
                        <div className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-full left-1/2 transform -translate-x-1/2">
                            {hairStyle}
                        </div>
                        
                        {/* Outfit Indicator */}
                        <div className="absolute -bottom-4 bg-purple-600 text-white text-xs px-3 py-1 rounded-full left-1/2 transform -translate-x-1/2 shadow-lg">
                            {outfit} Style
                        </div>
                    </div>
                    
                    {/* Companion */}
                    <div className="absolute top-2 right-2 text-4xl animate-bounce">
                        {companion}
                    </div>
                </div>
            </div>

            {/* Customization Controls */}
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Skin Tone</label>
                    <div className="flex gap-3 justify-center">
                        {skinTones.map(tone => (
                            <button
                                key={tone}
                                onClick={() => setSkinTone(tone)}
                                className={`w-10 h-10 rounded-full border-2 transition-all ${skinTone === tone ? 'border-purple-600 scale-110' : 'border-transparent'}`}
                                style={{ backgroundColor: tone }}
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Hairstyle</label>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                        {hairStyles.map(style => (
                            <button
                                key={style}
                                onClick={() => setHairStyle(style)}
                                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${hairStyle === style ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                            >
                                {style}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Outfit Style</label>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                        {outfits.map(style => (
                            <button
                                key={style}
                                onClick={() => setOutfit(style)}
                                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${outfit === style ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'}`}
                            >
                                {style}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Learning Companion</label>
                    <div className="flex gap-4 justify-center">
                        {companions.map(comp => (
                            <button
                                key={comp}
                                onClick={() => setCompanion(comp)}
                                className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center bg-gray-50 border-2 transition-all ${companion === comp ? 'border-orange-500 bg-orange-50 scale-110' : 'border-gray-100'}`}
                            >
                                {comp}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <Button fullWidth onClick={handleContinue}>Continue to Adventure</Button>
      </div>
    </div>
  );
};