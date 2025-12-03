
import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const EarthRotation = () => {
  const [rotation, setRotation] = useState(0);

  // Calculate time of day roughly based on rotation (0-360)
  // 0 = Noon (Sun facing), 180 = Midnight
  const normalizedRot = rotation % 360;
  const isNight = normalizedRot > 90 && normalizedRot < 270;
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRotation(parseInt(e.target.value));
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-900 rounded-3xl p-6 shadow-inner border border-gray-700 w-full h-full min-h-[400px]">
      
      {/* Simulation Viewport */}
      <div className="relative w-full max-w-xs aspect-square mb-8 flex items-center justify-center overflow-hidden">
        
        {/* Sun (Static Source of Light) */}
        <div className="absolute -left-12 top-1/2 -translate-y-1/2 z-10">
            <div className="relative">
                 <Sun size={64} className="text-yellow-400 animate-pulse" fill="#FACC15" />
                 <div className="absolute top-1/2 left-full w-48 h-32 -translate-y-1/2 bg-yellow-400/10 blur-xl rounded-[100%]"></div>
            </div>
        </div>

        {/* Earth Container */}
        <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-2xl bg-blue-500 z-20 border-2 border-blue-400/30">
            {/* Map Texture (CSS Pattern) */}
            <div 
                className="absolute inset-0 w-[200%] h-full opacity-80"
                style={{
                    background: 'conic-gradient(from 0deg, #10b981 0deg 40deg, #3b82f6 40deg 90deg, #10b981 90deg 160deg, #3b82f6 160deg 240deg, #059669 240deg 360deg)',
                    transform: `translateX(-${(rotation % 360) / 360 * 50}%)`,
                    transition: 'transform 0.1s linear'
                }}
            ></div>
            
            {/* Atmosphere Glow */}
            <div className="absolute inset-0 rounded-full shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.5),inset_10px_10px_20px_rgba(255,255,255,0.2)]"></div>

            {/* Shadow Overlay (The Terminator Line) */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-black/90 pointer-events-none mix-blend-multiply"></div>

            {/* User Marker */}
            <div 
                className="absolute top-1/2 left-1/2 w-4 h-4 bg-red-500 border-2 border-white rounded-full z-30 shadow-md"
                style={{
                    transform: `translate(-50%, -50%) rotate(${rotation}deg) translateX(40px) rotate(-${rotation}deg)` 
                }}
            >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white bg-black/50 px-2 rounded-full whitespace-nowrap">
                    You
                </div>
            </div>
        </div>

        {/* Background Stars */}
        <div className="absolute inset-0 z-0 opacity-50">
            <div className="absolute top-10 right-10 w-1 h-1 bg-white rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-1.5 h-1.5 bg-white rounded-full opacity-60"></div>
            <div className="absolute top-4 right-1/3 w-1 h-1 bg-blue-200 rounded-full"></div>
        </div>
      </div>

      {/* Controls */}
      <div className="w-full max-w-xs bg-gray-800 p-4 rounded-2xl border border-gray-700">
        <div className="flex justify-between items-center mb-2 text-white text-sm font-bold">
            <div className="flex items-center gap-2">
                {isNight ? <Moon size={16} className="text-blue-300"/> : <Sun size={16} className="text-yellow-400"/>}
                <span>{isNight ? "Night Time" : "Day Time"}</span>
            </div>
            <span className="text-gray-400 font-mono">Rot: {rotation}°</span>
        </div>
        <input 
            type="range" 
            min="0" 
            max="720" 
            value={rotation} 
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <p className="text-xs text-gray-400 mt-2 text-center">
            Slide to rotate Earth on its axis
        </p>
      </div>

    </div>
  );
};
