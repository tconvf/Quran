import React from 'react';
import { AppMode } from '../types';
import { Button } from './Button';
import { 
  BookOpen, 
  Brain, 
  Volume2, 
  ZoomIn, 
  ZoomOut, 
  Menu
} from 'lucide-react';

interface ControlsProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  fontSize: number;
  setFontSize: (size: number | ((prev: number) => number)) => void;
  toggleSidebar: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  mode,
  setMode,
  fontSize,
  setFontSize,
  toggleSidebar
}) => {
  return (
    <div className="sticky top-0 z-30 bg-cream/80 backdrop-blur-lg border-b border-gold-500/10 shadow-sm transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        {/* Right: Sidebar & Logo */}
        <div className="flex items-center gap-4 shrink-0">
          <button 
            onClick={toggleSidebar}
            className="p-2 text-emerald-900 hover:bg-emerald-900/5 rounded-lg transition-colors"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden sm:flex flex-col">
            <h1 className="text-xl font-bold text-emerald-900 font-amiri leading-none">اللوح المحفوظ</h1>
            <span className="text-xs text-gold-600 font-amiri">المقرأة الرقمية</span>
          </div>
        </div>

        {/* Center: Mode Switcher (Scrollable on mobile) */}
        <div className="flex-1 flex justify-center overflow-x-auto no-scrollbar px-2">
          <div className="flex items-center gap-1 bg-emerald-900/5 p-1.5 rounded-2xl">
            <Button 
              size="sm" 
              variant="ghost"
              active={mode === AppMode.READING}
              onClick={() => setMode(AppMode.READING)}
              className={`gap-2 rounded-xl ${mode === AppMode.READING ? '!bg-white !text-emerald-900 shadow-sm' : ''}`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">تلاوة</span>
            </Button>
            
            <Button 
              size="sm" 
              variant="ghost"
              active={mode === AppMode.MEMORIZATION}
              onClick={() => setMode(AppMode.MEMORIZATION)}
              className={`gap-2 rounded-xl ${mode === AppMode.MEMORIZATION ? '!bg-emerald-800 !text-white shadow-sm ring-1 ring-emerald-700' : ''}`}
            >
              <Brain className="w-4 h-4" />
              <span>تحفيظ</span>
            </Button>

            <Button 
              size="sm" 
              variant="ghost"
              active={mode === AppMode.RECITATION}
              onClick={() => setMode(AppMode.RECITATION)}
              className={`gap-2 rounded-xl ${mode === AppMode.RECITATION ? '!bg-white !text-emerald-900 shadow-sm' : ''}`}
            >
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline">استماع</span>
            </Button>
          </div>
        </div>

        {/* Left: Font Controls */}
        <div className="flex items-center gap-1 shrink-0 bg-emerald-900/5 rounded-lg p-1">
          <button 
            onClick={() => setFontSize(p => Math.max(18, p - 2))}
            className="p-2 text-emerald-800 hover:bg-white rounded-md transition-all disabled:opacity-30"
            disabled={fontSize <= 18}
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-emerald-900/50 w-6 text-center hidden sm:block">{fontSize}</span>
          <button 
            onClick={() => setFontSize(p => Math.min(60, p + 2))}
            className="p-2 text-emerald-800 hover:bg-white rounded-md transition-all disabled:opacity-30"
            disabled={fontSize >= 60}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};