import React, { useState, useEffect } from 'react';
import { Ayah, AppMode } from '../types';
import { Play, Eye, Volume2 } from 'lucide-react';

interface AyahItemProps {
  ayah: Ayah;
  mode: AppMode;
  isHidden: boolean;
  isActiveAudio: boolean;
  fontSize: number;
  onToggleHidden: (ayahNum: number) => void;
  onPlayAudio: (ayah: Ayah) => void;
}

export const AyahItem: React.FC<AyahItemProps> = ({
  ayah,
  mode,
  isHidden,
  isActiveAudio,
  fontSize,
  onToggleHidden,
  onPlayAudio
}) => {
  const [peek, setPeek] = useState(false);

  // Peek Logic: Show for 2 seconds then hide
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (peek) {
      timer = setTimeout(() => {
        setPeek(false);
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [peek]);

  const handleClick = () => {
    if (mode === AppMode.MEMORIZATION) {
      // If hidden, show briefly (peek). If visible, hide it.
      if (isHidden) {
        setPeek(true);
      } else {
        onToggleHidden(ayah.number);
      }
    } else if (mode === AppMode.RECITATION) {
      onPlayAudio(ayah);
    } else {
      // In reading mode, allow hiding manually too if they want to test themselves
      onToggleHidden(ayah.number);
    }
  };

  // State calculations
  const isTemporarilyVisible = peek;
  const isBlurred = isHidden && !isTemporarilyVisible;

  // Styles
  const containerBase = "relative w-full mb-1.5 rounded-lg transition-all duration-300 cursor-pointer select-none overflow-hidden";
  
  // Compact state styling
  const containerState = isActiveAudio
    ? "bg-white/80 border border-gold-500 shadow-[0_0_15px_rgba(212,175,55,0.15)] z-20"
    : "bg-white/60 border border-emerald-900/5 hover:bg-white hover:border-gold-500/30 hover:shadow-sm";
    
  return (
    <div 
      onClick={handleClick}
      className={`${containerBase} ${containerState}`}
    >
      {/* Decorative Corner (Top Left) - Smaller for compact view */}
      <div className="absolute top-0 left-0 w-8 h-8 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-emerald-900">
           <path d="M0 0 L40 0 Q100 0 100 60 L100 100 L60 100 Q0 100 0 40 Z" />
        </svg>
      </div>

      {/* Main Content Area - Reduced Padding */}
      <div className="relative py-3 px-5 flex flex-col items-center justify-center">
        
        {/* The Text Area */}
        <div className="relative w-full text-center">
          
          {/* The Text Content */}
          <div 
            className={`font-quran text-emerald-900 leading-[2.2] w-full transition-all duration-500 ${isBlurred ? 'blur-sm opacity-30 grayscale' : 'blur-0 opacity-100 grayscale-0'}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            {ayah.text}
            {/* Ayah End Symbol */}
            <span className="inline-flex items-center justify-center w-[1em] h-[1em] align-middle mx-1 text-gold-500 relative" style={{ fontSize: '0.8em' }}>
               <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full fill-current opacity-30">
                 <circle cx="50" cy="50" r="48" />
               </svg>
               <span className="relative z-10 font-amiri text-[0.6em] font-bold pt-1 text-emerald-800">{ayah.numberInSurah.toLocaleString('ar-EG')}</span>
            </span>
          </div>

          {/* Overlay Icon when hidden */}
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isBlurred ? 'opacity-100' : 'opacity-0'}`}>
            <div className="bg-cream/90 backdrop-blur-sm px-4 py-1 rounded-full border border-emerald-900/10 shadow-sm flex items-center gap-2">
               <Eye className="w-4 h-4 text-emerald-800" />
               <span className="text-xs font-amiri text-emerald-800">انقر للإظهار</span>
            </div>
          </div>
        
        </div>

        {/* Feedback Indicators */}
        {isActiveAudio ? (
          <div className="absolute top-2 right-2 text-gold-500 animate-pulse">
            <Play className="w-4 h-4 fill-current" />
          </div>
        ) : mode === AppMode.RECITATION && (
          <div className="absolute top-2 right-2 text-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity">
            <Volume2 className="w-4 h-4" />
          </div>
        )}

        {isTemporarilyVisible && (
           <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-gold-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm animate-fade-in-down font-amiri z-20">
             تلميح
           </div>
        )}

      </div>
    </div>
  );
};