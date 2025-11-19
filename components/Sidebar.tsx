import React from 'react';
import { Surah } from '../types';
import { BookOpen, ChevronRight, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  surahs: Surah[];
  currentSurah: Surah;
  onSelectSurah: (surah: Surah) => void;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  surahs, 
  currentSurah, 
  onSelectSurah,
  onClose
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`fixed inset-0 bg-emerald-900/50 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <div 
        className={`fixed inset-y-0 right-0 z-50 w-72 bg-cream-dark border-l border-gold-500/30 shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="h-20 flex items-center justify-between px-6 bg-emerald-800 text-cream border-b border-gold-500/20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
          
          <div className="flex items-center gap-3 relative z-10">
            <BookOpen className="w-6 h-6 text-gold-500" />
            <h2 className="text-2xl font-bold font-amiri pt-1">الفهرس</h2>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors md:hidden relative z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Surah List */}
        <div className="h-[calc(100vh-5rem)] overflow-y-auto p-4 space-y-2">
          {surahs.map((surah) => (
            <button
              key={surah.number}
              onClick={() => onSelectSurah(surah)}
              className={`w-full group flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${
                currentSurah.number === surah.number
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-md' 
                  : 'bg-white border-emerald-900/5 hover:border-gold-500/50 hover:bg-white hover:shadow-sm text-emerald-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${
                   currentSurah.number === surah.number ? 'border-gold-500 text-gold-500' : 'border-emerald-900/20 text-emerald-900/60'
                }`}>
                  {surah.number}
                </div>
                <span className="font-amiri text-lg pt-1">{surah.name}</span>
              </div>
              
              {currentSurah.number === surah.number ? (
                 <ChevronRight className="w-4 h-4 text-gold-500" />
              ) : (
                 <span className="text-xs font-amiri opacity-60">{surah.numberOfAyahs} آية</span>
              )}
            </button>
          ))}
          
          <div className="h-12"></div> {/* Spacer */}
        </div>
      </div>
    </>
  );
};